import express from 'express';
import { Department } from '../models/department';

const router = express.Router();

let departments: Department[] = [
  { id: 1, name: 'Engineering' },
  { id: 2, name: 'HR' }
];

// READ all
router.get('/', (req, res) => res.json(departments));

// READ one
router.get('/:id', (req, res) => {
  const dept = departments.find(d => d.id === +req.params.id);
  if (!dept) return res.sendStatus(404);
  res.json(dept);
});

// CREATE
router.post('/', (req, res) => {
  const newDept: Department = { id: Date.now(), ...req.body };
  departments.push(newDept);
  res.status(201).json(newDept);
});

// UPDATE
router.put('/:id', (req, res) => {
  const dept = departments.find(d => d.id === +req.params.id);
  if (!dept) return res.sendStatus(404);
  Object.assign(dept, req.body);
  res.json(dept);
});

// DELETE
router.delete('/:id', (req, res) => {
  departments = departments.filter(d => d.id !== +req.params.id);
  res.sendStatus(204);
});

export default router;
