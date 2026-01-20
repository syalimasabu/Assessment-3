

const express = require('express');
const router = express.Router();

let employees = [
  {
    id: 1,
    name: "John",
    designation: "Frontend Developer",
    location: "Trivandrum",
    salary: 40000
  },
  {
    id: 2,
    name: "Alex",
    designation: "UI Designer",
    location: "Kochi",
    salary: 35000
  }
];

let nextId = 3;

// Home
router.get('/', (req, res) => {
  res.render('home', { employees });
});

// Add Page
router.get('/add', (req, res) => {
  res.render('add');
});

// Add Employee
router.post('/add', (req, res) => {
  const { name, designation, location, salary } = req.body;

  employees.push({
    id: nextId++,
    name,
    designation,
    location,
    salary
  });

  res.redirect('/');
});

// Edit Page
router.get('/edit/:id', (req, res) => {
  const employee = employees.find(e => e.id == req.params.id);
  res.render('edit', { employee });
});

// Update Employee
router.post('/edit/:id', (req, res) => {
  const { name, designation, location, salary } = req.body;
  const employee = employees.find(e => e.id == req.params.id);

  employee.name = name;
  employee.designation = designation;
  employee.location = location;
  employee.salary = salary;

  res.redirect('/');
});

// Delete Employee
router.get('/delete/:id', (req, res) => {
  employees = employees.filter(e => e.id != req.params.id);
  res.redirect('/');
});

module.exports = router;


