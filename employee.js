// Employee constructor
function Employee(name, position, salary) {
  this.name = name;
  this.position = position;
  this.salary = salary;

  this.increaseSalary = function(amount) {
    this.salary += amount;
  };
}

// Array to store employees
const employees = [];

// Add employee
function addEmployee(name, position, salary) {
  const emp = new Employee(name, position, salary);
  employees.push(emp);
  console.log(` Added: ${name}`);
}

// Show all employees
function showEmployees() {
  console.log("\n Employee List:");
  employees.forEach((e, i) => {
    console.log(`${i + 1}. ${e.name} - ${e.position} - $${e.salary}`);
  });
}

// Increase salary
function raiseSalary(index, amount) {
  if (employees[index]) {
    employees[index].increaseSalary(amount);
    console.log(` Increased salary of ${employees[index].name} by $${amount}`);
  } else {
    console.log(" Employee not found!");
  }
}

// Example usage:
addEmployee("John", "Manager", 50000);
addEmployee("Sara", "Developer", 40000);
showEmployees();

raiseSalary(1, 5000);
showEmployees();  
