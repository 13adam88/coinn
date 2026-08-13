// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title MetaToExBridge
 * @dev Hada howa l-contract li ghadi ywata9 l-3amalyat (Document Transactions)
 * kayakhod l-flous mn l-wallet (MetaMask) w kaysifethom l-CEX (Binance, etc.)
 * w kay-sajel l-3amalya f l-Blockchain b 'Events'.
 */
contract MetaToExBridge {

    // Event li katsajel w twata9 l-3amalya f l-blockchain (History)
    event TransferDocumented(
        address indexed sender,      // Shkon sifet
        address indexed cexAddress,  // L-Adresse dyal l-Exchange (Binance...)
        address tokenAddress,        // L-Adresse dyal l-Coin (0x0 l-Native ETH/BNB)
        uint256 amount,              // Ch7al sifet
        uint256 timestamp            // L-w9t
    );

    /**
     * @dev 1. Sifet l-Native Coin (bhal ETH f Ethereum, ola MATIC f Polygon)
     * @param _cexAddress L-Adresse dyal d-dépôt f l'Exchange
     */
    function transferNative(address payable _cexAddress) external payable {
        require(msg.value > 0, "Amount must be greater than 0");
        require(_cexAddress != address(0), "Invalid CEX address");

        // 1. Sifet l-flous l-Exchange
        (bool success, ) = _cexAddress.call{value: msg.value}("");
        require(success, "Transfer failed");

        // 2. Wata9 l-3amalya (Sajelha f l-Blockchain)
        emit TransferDocumented(msg.sender, _cexAddress, address(0), msg.value, block.timestamp);
    }

    /**
     * @dev 2. Sifet Tokens (bhal USDT, USDC)
     * @param _token L-Adresse dyal l-USDT/USDC Smart Contract
     * @param _cexAddress L-Adresse dyal d-dépôt f l'Exchange
     * @param _amount Ch7al dyal l-flous
     */
    function transferERC20(address _token, address _cexAddress, uint256 _amount) external {
        require(_amount > 0, "Amount must be greater than 0");
        require(_cexAddress != address(0), "Invalid CEX address");

        // 1. Sifet l-Tokens mn 3nd l-User l-Exchange
        // Note: L-User khaso ykon dar "Approve" l-had l-contract 9bl ma y3ayet l-had l-fonction
        (bool success, bytes memory data) = _token.call(
            abi.encodeWithSelector(0x23b872dd, msg.sender, _cexAddress, _amount) // transferFrom selector
        );
        require(success && (data.length == 0 || abi.decode(data, (bool))), "Token transfer failed");

        // 2. Wata9 l-3amalya f l-Blockchain
        emit TransferDocumented(msg.sender, _cexAddress, _token, _amount, block.timestamp);
    }
}
