import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { createTask, deleteTask, getTasks, updateTask } from '../controllers/taskController.js';

const router = Router();
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array().map((e) => e.msg).join(', ') });
  next();
};

const titleRule = body('title').trim().isLength({ min: 2, max: 100 }).withMessage('Title must be 2–100 characters.');
const statusRule = body('status').optional().isIn(['Pending', 'In Progress', 'Completed']).withMessage('Invalid status.');
const priorityRule = body('priority').optional().isIn(['Low', 'Medium', 'High']).withMessage('Invalid priority.');

router.get('/', getTasks);
router.post('/', titleRule, statusRule, priorityRule, validate, createTask);
router.put('/:id', body('title').optional().trim().isLength({ min: 2, max: 100 }).withMessage('Title must be 2–100 characters.'), statusRule, priorityRule, validate, updateTask);
router.delete('/:id', deleteTask);

export default router;
