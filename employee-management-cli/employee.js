const fs = require("fs");
const readline = require("readline");

const FILE = "employees.json";

let employees = [];

if (fs.existsSync(FILE)) {
  employees = JSON.parse(fs.readFileSync(FILE));
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function saveData() {
  fs.writeFileSync(FILE, JSON.stringify(employees, null, 2));
}

function showMenu() {
  console.log("\nEmployee Management System");
  console.log("1. Add Employee");
  console.log("2. List Employees");
  console.log("3. Update Employee");
  console.log("4. Delete Employee");
  console.log("5. Exit");

  rl.question("Select an option: ", handleMenu);
}

function handleMenu(choice) {

  switch (choice) {

    case "1":
      addEmployee();
      break;

    case "2":
      listEmployees();
      break;

    case "3":
      updateEmployee();
      break;

    case "4":
      deleteEmployee();
      break;

    case "5":
      console.log("Exiting...");
      rl.close();
      break;

    default:
      console.log("Invalid option!");
      showMenu();
  }
}

function addEmployee() {

  rl.question("Employee Name: ", name => {

    rl.question("Position: ", position => {

      rl.question("Salary: ", salary => {

        employees.push({
          name,
          position,
          salary
        });

        saveData();

        console.log("Employee added successfully!");
        showMenu();
      });
    });
  });
}

function listEmployees() {

  console.log("\nEmployee List:");

  employees.forEach((emp, index) => {
    console.log(
      `${index + 1}. Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`
    );
  });

  showMenu();
}

function updateEmployee() {

  rl.question("Enter employee number to update: ", num => {

    let index = num - 1;

    if (employees[index]) {

      rl.question("New Name: ", name => {

        rl.question("New Position: ", position => {

          rl.question("New Salary: ", salary => {

            employees[index] = { name, position, salary };

            saveData();

            console.log("Employee updated successfully!");
            showMenu();
          });
        });
      });

    } else {
      console.log("Employee not found!");
      showMenu();
    }
  });
}

function deleteEmployee() {

  rl.question("Enter employee number to delete: ", num => {

    let index = num - 1;

    if (employees[index]) {

      employees.splice(index, 1);

      saveData();

      console.log("Employee deleted successfully!");
    } else {
      console.log("Employee not found!");
    }

    showMenu();
  });
}

showMenu();