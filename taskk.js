// JS79 - Person constructor
function Person(name, age) {
    this.name = name;
    this.age = age;
}
let p1 = new Person("Meera", 25);
let p2 = new Person("Arun", 30);
console.log(p1, p2);


// JS80 - Greeting method
function Person(name, age) {
    this.name = name;
    this.age = age;
    this.greet = function () {
        console.log("Hello, my name is " + this.name + " and I am " + this.age + " years old.");
    };
}
let ps1=new Person("karishma",27);
ps1.greet();

// JS81 - Car constructor
function Car(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.display = function () {
        console.log("Car Details:"+ this.brand+ "" + this.model+ "" + this.year+"");
    };
}
let car1 = new Car("Toyota", "Innova", 2020);
car1.display();

// JS82 - Car age method
Car.prototype.getAge = function () {
    let currentYear = new Date().getFullYear();
    return currentYear - this.year;
};
console.log("Car age:", car1.getAge(), "years");

// JS83 - Using 'this'
function Student(name, grade) {
    this.name = name;
    this.grade = grade;
    this.showInfo = function () {
        console.log("Student " + this.name + " has grade " + this.grade);
    };
}
let s1 = new Student("Divya", "A");
s1.showInfo();

// JS84 - Bank Account
function BankAccount(accountNumber, balance = 0) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.deposit = function (amount) {
        this.balance += amount;
        console.log("Deposited:", amount);
    };
    this.withdraw = function (amount) {
        if (amount > this.balance) {
            console.log("Insufficient balance");
        } else {
            this.balance -= amount;
            console.log("Withdrawn:", amount);
        }
    };
    this.checkBalance = function () {
        console.log("Current balance:", this.balance);
    };
}
let acc = new BankAccount(101, 1000);
acc.deposit(500);
acc.withdraw(300);
acc.checkBalance();

// JS85 - Default values
function Product(name = "Unknown", price = 0) {
    this.name = name;
    this.price = price;
    this.show = function () {
        console.log("Product:", this.name, "| Price:", this.price);
    };
}
let pr1 = new Product();
let pr2 = new Product("Laptop", 50000);
pr1.show();
pr2.show();

// JS86 - Student average grade
function StudentGrades(name, grades) {
    this.name = name;
    this.grades = grades;
    this.getAverage = function () {
        let total = 0;
        for (let i = 0; i < this.grades.length; i++) {
            total += this.grades[i];
        }
        return total / this.grades.length;
    };
}
let stu1 = new StudentGrades("Meena", [85, 90, 95]);
console.log("Average grade:", stu1.getAverage());

// JS87 - Prototype method add
Person.prototype.sayBye = function () {
    console.log(this.name + " says goodbye!");
};
p1.sayBye();

// JS88 - Book filter by price
function Book(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
}
let books = [
    new Book("Book A", "Author X", 200),
    new Book("Book B", "Author Y", 400),
    new Book("Book C", "Author Z", 150)
];
let cheapBooks = books.filter(b => b.price < 300);
console.log("Books under ₹300:", cheapBooks);

// JS89 - Inheritance
function Employee(name, salary) {
    this.name = name;
    this.salary = salary;
}
function Manager(name, salary, department) {
    Employee.call(this, name, salary);
    this.department = department;
}
let m1 = new Manager("Arjun", 60000, "HR");
console.log(m1);

// JS90 - ShoppingCart
function ShoppingCart() {
    this.products = [];
    this.addProduct = function (product) {
        this.products.push(product);
    };
    this.removeProduct = function (name) {
        this.products = this.products.filter(p => p.name !== name);
    };
    this.getTotal = function () {
        return this.products.reduce((total, p) => total + p.price, 0);
    };
}
function ProductItem(name, price, category) {
    this.name = name;
    this.price = price;
    this.category = category;
}
let cart = new ShoppingCart();
cart.addProduct(new ProductItem("Laptop", 1000, "Electronics"));
cart.addProduct(new ProductItem("Headphones", 200, "Accessories"));
console.log("Total Price:", cart.getTotal());

// JS91 - new inside another constructor
function Address(city, pincode) {
    this.city = city;
    this.pincode = pincode;
}
function PersonWithAddress(name, city, pincode) {
    this.name = name;
    this.address = new Address(city, pincode);
}
let per1 = new PersonWithAddress("Nila", "Chennai", 600001);
console.log(per1);