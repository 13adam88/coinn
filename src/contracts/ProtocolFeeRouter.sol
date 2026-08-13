// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title ProtocolFeeRouter
 * @dev Model 2: Fee-per-Transfer Smart Contract implementation. 
 * Securely takes a percentage-based fee and forwards the remainder to the target exchange address in a single atomic transaction.
 */
contract ProtocolFeeRouter is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    // Fee represented in basis points (10000 = 100%)
    // e.g. 10 bps = 0.1%
    uint256 public feeBasisPoints = 10; 
    address payable public feeRecipient;

    event FeeUpdated(uint256 newFeeBasisPoints);
    event RecipientUpdated(address newRecipient);
    event DepositRouted(
        address indexed sender, 
        address indexed target, 
        address token, 
        uint256 amountSent, 
        uint256 feeTaken
    );

    constructor(address payable _feeRecipient) Ownable(msg.sender) {
        require(_feeRecipient != address(0), "Invalid recipient");
        feeRecipient = _feeRecipient;
    }

    /**
     * @dev Routes native tokens (ETH/BNB) to the target, extracting the fee.
     * @param target The target exchange deposit address
     */
    function routeNative(address payable target) external payable nonReentrant {
        require(msg.value > 0, "Amount must be greater than 0");
        require(target != address(0), "Invalid target address");

        uint256 fee = (msg.value * feeBasisPoints) / 10000;
        uint256 amountAfterFee = msg.value - fee;

        // Forward fee to protocol treasury
        if (fee > 0) {
            (bool feeSuccess, ) = feeRecipient.call{value: fee}("");
            require(feeSuccess, "Fee transfer failed");
        }

        // Forward remainder to the user's exchange target
        (bool targetSuccess, ) = target.call{value: amountAfterFee}("");
        require(targetSuccess, "Target transfer failed");

        emit DepositRouted(msg.sender, target, address(0), amountAfterFee, fee);
    }

    /**
     * @dev Routes ERC-20 tokens to the target, extracting the fee.
     * Requires the user to have called `approve()` on the token contract first.
     * @param token The ERC-20 token address
     * @param target The target exchange deposit address
     * @param amount The total amount of tokens being transferred
     */
    function routeERC20(address token, address target, uint256 amount) external nonReentrant {
        require(amount > 0, "Amount must be greater than 0");
        require(target != address(0), "Invalid target address");
        require(token != address(0), "Invalid token address");

        uint256 fee = (amount * feeBasisPoints) / 10000;
        uint256 amountAfterFee = amount - fee;

        IERC20 tokenContract = IERC20(token);

        // Safely transfer full amount from user to this router contract
        tokenContract.safeTransferFrom(msg.sender, address(this), amount);

        // Transfer fee to protocol treasury
        if (fee > 0) {
            tokenContract.safeTransfer(feeRecipient, fee);
        }

        // Transfer remainder to exchange target
        tokenContract.safeTransfer(target, amountAfterFee);

        emit DepositRouted(msg.sender, target, token, amountAfterFee, fee);
    }

    // --- Admin Functions ---

    function updateFeeBasisPoints(uint256 _newBps) external onlyOwner {
        require(_newBps <= 1000, "Fee cannot exceed 10%");
        feeBasisPoints = _newBps;
        emit FeeUpdated(_newBps);
    }

    function updateFeeRecipient(address payable _newRecipient) external onlyOwner {
        require(_newRecipient != address(0), "Invalid recipient");
        feeRecipient = _newRecipient;
        emit RecipientUpdated(_newRecipient);
    }
}
