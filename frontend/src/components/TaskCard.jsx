import React,{useState} from 'react';
import { CalendarDays, Check, Circle, Clock3, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const nextStatus = task.status === 'Pending' ? 'In Progress' : task.status === 'In Progress' ? 'Completed' : 'Pending';
  const dateLabel = task.dueDate ? new Date(`${task.dueDate.slice(0, 10)}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'No due date';
  return (
    <article className={`task-card ${task.status === 'Completed' ? 'task-completed' : ''}`}>
      <button className={`status-toggle ${task.status === 'Completed' ? 'is-done' : ''}`} onClick={() => onStatusChange(task._id, nextStatus)} title={`Move to ${nextStatus}`} aria-label={`Change status from ${task.status}`}>
        {task.status === 'Completed' ? <Check size={16} /> : task.status === 'In Progress' ? <Clock3 size={16} /> : <Circle size={16} />}
      </button>
      <div className="task-content">
        <div className="task-title-line"><h3>{task.title}</h3><span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span></div>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta"><span className={`status-label status-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span><span className="due-date"><CalendarDays size={13} />{dateLabel}</span></div>
      </div>
      <div className="task-actions"><button className="icon-button" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`}><Pencil size={15} /></button><button className="icon-button delete-button" onClick={() => onDelete(task)} aria-label={`Delete ${task.title}`}><Trash2 size={15} /></button></div>
    </article>
  );
}
