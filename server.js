// (By Bhargav Rane TY-BCA B)
// server.js
const express = require("express");
const app = express();
const port = 3000;

app.use(express.json()); // To handle JSON request body

// Sample Employee data (acting as our "database")
let employees = [
  { id: 1, name: "Bhargav Rane", age: 21, position: "Developer", department: "IT", salary: 50000 },
  { id: 2, name: "Babita Iyer", age: 28, position: "Designer", department: "UI/UX", salary: 45000 },
];

// GET /employees → List all Employees
app.get("/employees", (req, res) => {
  res.json(employees);
});

// POST /employees → Add a new Employee
app.post("/employees", (req, res) => {
  const newEmployee = {
    id: employees.length + 1,
    name: req.body.name,
    age: req.body.age,
    position: req.body.position,
    department: req.body.department,
    salary: req.body.salary,
  };
  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

// GET /employees/:id → Get details of an Employee by ID
app.get("/employees/:id", (req, res) => {
  const employee = employees.find(e => e.id === parseInt(req.params.id));
  if (!employee) return res.status(404).json({ message: "Employee not found" });
  res.json(employee);
});

// DELETE /employees/:id → Delete an Employee by ID
app.delete("/employees/:id", (req, res) => {
  const employeeIndex = employees.findIndex(e => e.id === parseInt(req.params.id));
  if (employeeIndex === -1) return res.status(404).json({ message: "Employee not found" });

  const deleted = employees.splice(employeeIndex, 1);
  res.json({ message: "Employee deleted", employee: deleted[0] });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
