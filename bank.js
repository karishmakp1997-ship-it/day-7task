function BankAccount(accountNumber, balance = 0) {
    this.accountNumber = accountNumber;
    this.balance = balance;

    this.deposit = function (amount) {
        this.balance += amount;
        console.log(`Deposited: ₹${amount}. New Balance: ₹${this.balance}`);
    };

    this.withdraw = function (amount) {
        if (amount > this.balance) {
            console.log(" Insufficient balance. Withdrawal denied.");
        } else {
            this.balance -= amount;
            console.log(`Withdrawn: ₹${amount}. Remaining Balance: ₹${this.balance}`);
        }
    };

    this.checkBalance = function () {
        console.log(`💰 Current Balance: ₹${this.balance}`);
    };
}

let account1 = new BankAccount(101, 1000);
account1.checkBalance();
account1.deposit(500);
account1.withdraw(300);
account1.withdraw(1500);
account1.checkBalance();




