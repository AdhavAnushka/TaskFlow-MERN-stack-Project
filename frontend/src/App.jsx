import React from 'react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Activity, ArrowUpRight, CheckCircle2, CircleDashed, ClipboardList, Plus, Search, Sparkles, Target } from 'lucide-react';
import TaskCard from './components/TaskCard.jsx';
import TaskForm from './components/TaskForm.jsx';
import { getErrorMessage, taskApi } from './services/taskApi.js';

const filters = ['All', 'Pending', 'In Progress', 'Completed'];
const priorities = ['All', 'Low', 'Medium', 'High'];  

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const result = await taskApi.getAll();
      setTasks(result);
      setError('');
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const counts = useMemo(() => ({
    all: tasks.length,
    pending: tasks.filter((task) => task.status === 'Pending').length,
    progress: tasks.filter((task) => task.status === 'In Progress').length,
    completed: tasks.filter((task) => task.status === 'Completed').length
  }), [tasks]);

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesStatus = filter === 'All' || task.status === filter;
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;  
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${task.title} ${task.description}`.toLowerCase().includes(query);
    return matchesStatus && matchesSearch && matchesPriority;  
  }), [tasks, filter, search,priorityFilter]);

  const saveTask = async (payload) => {
    setSaving(true);
    try {
      if (editingTask) await taskApi.update(editingTask._id, payload);
      else await taskApi.create(payload);
      setFormOpen(false); setEditingTask(null); setNotice(editingTask ? 'Task updated successfully.' : 'Task created successfully.');
      await loadTasks();
    } catch (err) { setError(getErrorMessage(err)); }
    finally { setSaving(false); }
  };

  const changeStatus = async (id, status) => {
    try { await taskApi.update(id, { status }); await loadTasks(); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete “${task.title}”? This cannot be undone.`)) return;
    try { await taskApi.remove(task._id); setNotice('Task deleted.'); await loadTasks(); }
    catch (err) { setError(getErrorMessage(err)); }
  };

  useEffect(() => {
    if (!notice && !error) return undefined;
    const timer = window.setTimeout(() => { setNotice(''); setError(''); }, 4500);
    return () => window.clearTimeout(timer);
  }, [notice, error]);

  const openCreate = () => { setEditingTask(null); setFormOpen(true); };
  const openEdit = (task) => { setEditingTask(task); setFormOpen(true); };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home"><span className="brand-mark"><CheckCircle2 size={22} /></span><span>taskflow<span className="brand-dot">.</span></span></a>
        <div className="workspace-label">WORKSPACE</div>
        <a className="nav-link active" href="#tasks"><ClipboardList size={18} />My tasks</a>
        <div className="sidebar-bottom"><div className="help-card"><span className="help-icon"><Sparkles size={17} /></span><strong>Make room for focus.</strong><p>Small steps add up to big progress.</p></div><div className="sidebar-foot">TaskFlow <span>·</span> Stay in your flow</div></div>
      </aside>

      <main className="main-content" id="home">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>My tasks</strong></div><div className="topbar-date">YOUR PERSONAL WORKSPACE <span className="online-dot" /></div></header>
        <section className="page-wrap" id="tasks">
          <div className="welcome-row"><div><div className="eyebrow welcome-eyebrow"><Sparkles size={13} /> A CLEAR PLAN, A CALMER DAY</div><h1>Make today <span>count.</span></h1><p className="subtitle">Keep your priorities close and your progress moving.</p></div><button className="button button-primary add-button" onClick={openCreate}><Plus size={17} /> Add new task</button></div>

          <section className="stats-grid" aria-label="Task overview">
            <div className="stat-card"><div className="stat-top"><span>Total tasks</span><span className="stat-icon icon-violet"><ClipboardList size={17} /></span></div><div className="stat-number">{counts.all}</div><div className="stat-foot">Across your workspace</div></div>
            <div className="stat-card"><div className="stat-top"><span>To do</span><span className="stat-icon icon-amber"><CircleDashed size={17} /></span></div><div className="stat-number">{counts.pending}</div><div className="stat-foot">Ready when you are</div></div>
            <div className="stat-card"><div className="stat-top"><span>In progress</span><span className="stat-icon icon-blue"><Activity size={17} /></span></div><div className="stat-number">{counts.progress}</div><div className="stat-foot">Currently underway</div></div>
            <div className="stat-card"><div className="stat-top"><span>Completed</span><span className="stat-icon icon-green"><Target size={17} /></span></div><div className="stat-number">{counts.completed}</div><div className="stat-foot">One step at a time</div></div>
          </section>

          <section className="tasks-section">
            <div className="section-heading"><div><h2>Your tasks</h2><p>Everything you want to get done, in one place.</p></div><span className="task-count">{visibleTasks.length} {visibleTasks.length === 1 ? 'task' : 'tasks'}</span></div>
            <div className="toolbar"><div className="filter-tabs" role="tablist" aria-label="Filter tasks">{filters.map((item) => <button key={item} role="tab" aria-selected={filter === item} className={`filter-tab ${filter === item ? 'selected' : ''}`} onClick={() => setFilter(item)}>{item}{item === 'All' && <span>{counts.all}</span>}</button>)}</div><select
  value={priorityFilter}
  onChange={(event) => setPriorityFilter(event.target.value)}
>
  <option value="All">All Priority</option>
  <option value="Medium">Medium</option>
  <option value="Low">Low</option>
  <option value="High">High</option>
</select><label className="search-box"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks..." aria-label="Search tasks" /></label></div>

            {error && <div className="alert alert-error">{error} <button onClick={() => setError('')} aria-label="Dismiss error">×</button></div>}
            {notice && <div className="alert alert-success">{notice}</div>}
            {loading ? <div className="empty-state"><div className="loader" /><h3>Loading your tasks...</h3><p>Getting your workspace ready.</p></div> : visibleTasks.length ? <div className="task-list">{visibleTasks.map((task) => <TaskCard key={task._id} task={task} onEdit={openEdit} onDelete={deleteTask} onStatusChange={changeStatus} />)}</div> : <div className="empty-state"><div className="empty-icon"><ClipboardList size={24} /></div><h3>{search || filter !== 'All' ? 'No matching tasks' : 'Your task list is clear'}</h3><p>{search || filter !== 'All' ? 'Try a different search or status filter.' : 'Add your first task and give your day a little direction.'}</p>{!search && filter === 'All' && <button className="button button-primary" onClick={openCreate}><Plus size={16} /> Create your first task</button>}</div>}
          </section>
          <footer className="page-footer">A little progress each day adds up to big results. <ArrowUpRight size={14} /></footer>
        </section>
      </main>
      {formOpen && <TaskForm task={editingTask} onClose={() => { setFormOpen(false); setEditingTask(null); }} onSave={saveTask} saving={saving} />}
    </div>
  );
}
