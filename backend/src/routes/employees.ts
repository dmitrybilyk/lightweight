import express from 'express';
import { Employee } from '../models/employee';

const router = express.Router();

// In-memory storage for demonstration
let employees: Employee[] = [
  { id: 1, name: 'Alice', departmentId: 1 },
  { id: 2, name: 'Bob', departmentId: 2 }
];

// GET all employees (optionally filter by departmentId)
router.get('/', (req, res) => {
  const { departmentId } = req.query;
  if (departmentId) {
    const filtered = employees.filter(
      e => e.departmentId === Number(departmentId)
    );
    return res.json(filtered);
  }
  res.json(employees);
});

// GET employee by id
router.get('/:id', (req, res) => {
  const emp = employees.find(e => e.id === +req.params.id);
  if (!emp) return res.sendStatus(404);
  res.json(emp);
});

// CREATE new employee
router.post('/', (req, res) => {
  const newEmp: Employee = { id: Date.now(), ...req.body };
  employees.push(newEmp);
  res.status(201).json(newEmp);
});

// UPDATE employee by id
router.put('/:id', (req, res) => {
  const emp = employees.find(e => e.id === +req.params.id);
  if (!emp) return res.sendStatus(404);
  Object.assign(emp, req.body);
  res.json(emp);
});

// DELETE employee by id
router.delete('/:id', (req, res) => {
  employees = employees.filter(e => e.id !== +req.params.id);
  res.sendStatus(204);
});

export default router;
