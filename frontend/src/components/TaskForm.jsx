import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const emptyTask = { title: '', description: '', priority: 'Medium', status: 'Pending', dueDate: '' };

export default function TaskForm({ task, onClose, onSave, saving }) {
  const [form, setForm] = useState(emptyTask);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(task ? { ...emptyTask, ...task, dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '' } : emptyTask);
  }, [task]);

  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    if (form.title.trim().length < 2) return setError('Please enter a title with at least 2 characters.');
    setError('');
    await onSave({ ...form, title: form.title.trim(), description: form.description.trim(), dueDate: form.dueDate || null });
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-heading">
          <div><span className="eyebrow">TASK DETAILS</span><h2 id="form-title">{task ? 'Edit task' : 'Create a task'}</h2></div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close"><X size={19} /></button>
        </div>
        <form onSubmit={submit} className="task-form">
          <label>Task title <span className="required">*</span><input name="title" value={form.title} onChange={change} placeholder="e.g. Prepare project presentation" maxLength="100" autoFocus /></label>
          <label>Description<textarea name="description" value={form.description} onChange={change} placeholder="Add a few details..." rows="3" maxLength="500" /></label>
          <div className="form-grid">
            <label>Priority<select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select></label>
            <label>Status<select name="status" value={form.status} onChange={change}><option>Pending</option><option>In Progress</option><option>Completed</option></select></label>
          </div>
          <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change} /></label>
          {error && <p className="form-error">{error}</p>}
          <div className="modal-actions"><button className="button button-quiet" type="button" onClick={onClose}>Cancel</button><button className="button button-primary" disabled={saving}>{saving ? 'Saving...' : task ? 'Save changes' : 'Create task'}</button></div>
        </form>
      </section>
    </div>
  );
}
