// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title MyWallet
 * @dev Simple Ethereum wallet contract where only the owner can send Ether.
 * Supports deposits, withdrawals, balance checking, and receiving ETH directly.
 */ 
contract MyWallet {
   
    address public owner;
    
   
    event Deposit(address indexed sender, uint amount);

    
    event Withdraw(address indexed to, uint amount);

    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    
    function deposit() public payable {
        require(msg.value > 0, "Deposit must be > 0");
        emit Deposit(msg.sender, msg.value);
    }

    
    function getBalance() public view returns (uint) {
        return address(this).balance;
    }

  
    function sendEther(address payable to, uint amount) public onlyOwner {
        require(to != address(0), "Invalid address");
        require(amount <= address(this).balance, "Not enough balance");
        to.transfer(amount);
        emit Withdraw(to, amount);
    }

    
    receive() external payable {
        emit Deposit(msg.sender, msg.value);
    }


    fallback() external payable {
        emit Deposit(msg.sender, msg.value);
    }
}
