// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title CryptoBridgePro
 * @dev Smart Contract l-SaaS "Crypto Bridge Pro" b l-Lgha l-3arabiya
 * Had l-contract kay3alaj 3amalyat l-bridge b-shakl automatic:
 * - Kayakhod 1% Fee k-3amoula l-sahib l-mshro3 (Owner Wallet)
 * - Kaysifet 99% l-3onwan d-depot dyal Binance/Kucoin dyal l-user
 * - Kayd3am 3 dyal les réseaux: Polygon, BSC, w Ethereum
 */

interface IERC20 {
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    function transfer(address recipient, uint256 amount) external returns (bool);
}

contract CryptoBridgePro {
    // 1. L-3onwan dyal l-Owner (Fin katmshi 1% fee)
    address payable public ownerWallet;

    // 2. Nsba d l-3amoula (1% = 100 Basis Points mn a9sl 10,000)
    uint256 public constant FEE_PERCENTAGE = 100; // 1% = 100/10000
    uint256 public constant DENOMINATOR = 10000;

    // 3. Events bash nwata9o l-3amalyat f l-Blockchain (Audit Trail)
    event BridgeTransferExecuted(
        address indexed userWallet,      // 3onwan l-user
        address indexed cexDepositAddress,// 3onwan Binance/Kucoin
        uint256 totalAmount,             // L-mblagh l-ijmali
        uint256 netAmountSent,           // L-mblagh li msha l-CEX (99%)
        uint256 feeAmount,               // L-3amoula (1%)
        string networkName,              // Smyt l-reseau (Polygon / BSC / ETH)
        uint256 timestamp                // L-waqt
    );

    event OwnerWalletUpdated(address indexed oldOwner, address indexed newOwner);

    // Modifier bash gir l-Owner y9der ygadam l-3onwan
    modifier onlyOwner() {
        require(msg.sender == ownerWallet, "Ghir l-owner li 3ndo l-7aq");
        _;
    }

    /**
     * @dev Constructeur: Kay-7addad l-3onwan d l-owner mli kayt-deploya l-contract
     */
    constructor(address payable _ownerWallet) {
        require(_ownerWallet != address(0), "3onwan ghir sali7");
        ownerWallet = _ownerWallet;
    }

    /**
     * @dev 1. Transfert dyal Native Coins (ETH / BNB / MATIC)
     * @param _cexDepositAddress 3onwan d-depot dyal Binance/KuCoin
     * @param _networkName Smyt l-reseau ("Polygon", "BSC", "Ethereum")
     */
    function bridgeNativeCoin(address payable _cexDepositAddress, string memory _networkName) external payable {
        require(msg.value > 0, "L-mblagh khaso ykoon kbar mn 0");
        require(_cexDepositAddress != address(0), "3onwan Binance/Kucoin ghir sali7");

        uint256 totalAmount = msg.value;

        // 7sab 1% Fee w 99% Net Amount
        uint256 feeAmount = (totalAmount * FEE_PERCENTAGE) / DENOMINATOR;
        uint256 netAmount = totalAmount - feeAmount;

        // 1. Sifet 1% Fee l-Owner
        (bool feeSuccess, ) = ownerWallet.call{value: feeAmount}("");
        require(feeSuccess, "Fashalat 3amalyat irsal 1% fee");

        // 2. Sifet 99% Net Amount l-Binance/Kucoin
        (bool sendSuccess, ) = _cexDepositAddress.call{value: netAmount}("");
        require(sendSuccess, "Fashalat 3amalyat irsal 99% l-CEX");

        // 3. Wata9 l-3amalya f l-Blockchain
        emit BridgeTransferExecuted(
            msg.sender,
            _cexDepositAddress,
            totalAmount,
            netAmount,
            feeAmount,
            _networkName,
            block.timestamp
        );
    }

    /**
     * @dev 2. Transfert dyal Tokens ERC20 (USDT, USDC...)
     * @param _tokenContract 3onwan Smart Contract dyal Token
     * @param _cexDepositAddress 3onwan d-depot f Binance/Kucoin
     * @param _amount L-mblagh klamel (b decimals)
     * @param _networkName Smyt l-reseau
     */
    function bridgeERC20Token(
        address _tokenContract,
        address _cexDepositAddress,
        uint256 _amount,
        string memory _networkName
    ) external {
        require(_amount > 0, "L-mblagh khaso ykoon kbar mn 0");
        require(_tokenContract != address(0) && _cexDepositAddress != address(0), "3onwan ghir sali7");

        IERC20 token = IERC20(_tokenContract);

        // 7sab 1% Fee w 99% Net Amount
        uint256 feeAmount = (_amount * FEE_PERCENTAGE) / DENOMINATOR;
        uint256 netAmount = _amount - feeAmount;

        // 1. Jbed 1% Fee w sifetha l-Owner Wallet
        bool feeTransfer = token.transferFrom(msg.sender, ownerWallet, feeAmount);
        require(feeTransfer, "Fashalat 3amalyat jbad 1% fee token");

        // 2. Jbed 99% Net Amount w sifetha l-CEX
        bool netTransfer = token.transferFrom(msg.sender, _cexDepositAddress, netAmount);
        require(netTransfer, "Fashalat 3amalyat jbad 99% token l-CEX");

        // 3. Wata9 l-3amalya
        emit BridgeTransferExecuted(
            msg.sender,
            _cexDepositAddress,
            _amount,
            netAmount,
            feeAmount,
            _networkName,
            block.timestamp
        );
    }

    /**
     * @dev Tghiyir 3onwan l-Owner (Ghir l-Owner li 3ndo l-7aq)
     */
    function setOwnerWallet(address payable _newOwner) external onlyOwner {
        require(_newOwner != address(0), "3onwan ghir sali7");
        emit OwnerWalletUpdated(ownerWallet, _newOwner);
        ownerWallet = _newOwner;
    }
}
