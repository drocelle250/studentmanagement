import React, { useState } from 'react';

const TaskApp = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (editId !== null) {
      setTasks(tasks.map(t => t.id === editId ? { ...t, title: input } : t));
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), title: input, completed: false }]);
    }
    setInput('');
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">✅ Task Tracker</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input type="text" value={input} onChange={e => setInput(e.target.value)} className="flex-1 p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500" placeholder="What needs to be done?" />
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition shadow-sm">
          {editId !== null ? 'Save' : 'Add Task'}
        </button>
      </form>

      {/* Task List */}
      <ul className="space-y-3">
        {tasks.length === 0 ? (
          <p className="text-center text-gray-500 py-4">All caught up! 🎉</p>
        ) : (
          tasks.map(t => (
            <li key={t.id} className={`flex items-center justify-between p-4 rounded-xl border transition-all ${t.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200 shadow-sm'}`}>
              <div className="flex items-center space-x-3 flex-1 cursor-pointer" onClick={() => toggleComplete(t.id)}>
                <input type="checkbox" checked={t.completed} onChange={() => {}} className="h-5 w-5 rounded text-blue-600 focus:ring-blue-500 border-gray-300" />
                <span className={`text-base font-medium transition ${t.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>{t.title}</span>
              </div>
              
              <div className="flex space-x-2 ml-4">
                <button onClick={() => { setInput(t.title); setEditId(t.id); }} className="text-amber-600 hover:text-amber-700 font-medium text-sm px-2 py-1 rounded">Edit</button>
                <button onClick={() => setTasks(tasks.filter(item => item.id !== t.id))} className="text-red-600 hover:text-red-700 font-medium text-sm px-2 py-1 rounded">Delete</button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default TaskApp;