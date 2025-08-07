// src/components/TodoForm.jsx
import { useState, useEffect } from 'react';

export default function TodoForm({ onSubmit, editingTask }) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState('normal');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDesc(editingTask.desc);
      setPriority(editingTask.priority);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;

    const newTask = {
      id: editingTask?.id || Date.now(),
      title,
      desc,
      priority,
    };

    onSubmit(newTask);
    setTitle('');
    setDesc('');
    setPriority('normal');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        className="p-2 rounded w-full bg-gray-800 text-white"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="p-2 rounded w-full bg-gray-800 text-white"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <select
        className="p-2 rounded bg-gray-800 text-white"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="important">Important</option>
        <option value="normal">Normal</option>
      </select>
      <button
        type="submit"
        className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
      >
        {editingTask ? 'Update' : 'Submit'}
      </button>
    </form>
  );
}
