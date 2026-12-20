import mongoose from 'mongoose';
import Task from '../models/Task.js';

const allowedFields = ['title', 'description', 'status', 'priority', 'dueDate'];

export async function getTasks(req, res, next) {
  try {
    const { status, priority, search } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (priority && priority !== 'All') filter.priority = priority;
    if (search?.trim()) filter.title = { $regex: search.trim(), $options: 'i' };
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (error) { next(error); }
}

export async function createTask(req, res, next) {
  try {
    const task = await Task.create({
      title: req.body.title,
      description: req.body.description ?? '',
      priority: req.body.priority ?? 'Medium',
      status: req.body.status ?? 'Pending',
      dueDate: req.body.dueDate || null
    });
    res.status(201).json({ task });
  } catch (error) { next(error); }
}

export async function updateTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowedFields.includes(key)));
    if (!Object.keys(updates).length) return res.status(400).json({ message: 'Provide at least one valid field to update.' });
    const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.json({ task });
  } catch (error) { next(error); }
}

export async function deleteTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID.' });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found.' });
    res.json({ message: 'Task deleted successfully.' });
  } catch (error) { next(error); }
}
