// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import TodoForm from '../components/TodoForm';
import TodoCard from '../components/TodoCard';
import { logoutUser } from '../utils/auth';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('tasks');
    if (stored) setTasks(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (task) => {
    if (editingTask) {
      setTasks(tasks.map((t) => (t.id === editingTask.id ? task : t)));
      setEditingTask(null);
    } else {
      setTasks([...tasks, { ...task, id: Date.now() }]);
    }
  };

  const handleDelete = (id) => setTasks(tasks.filter((t) => t.id !== id));
  const handleEdit = (task) => setEditingTask(task);

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const importantTasks = tasks.filter((t) => t.priority === 'important');
  const normalTasks = tasks.filter((t) => t.priority === 'normal');

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-4xl font-bold">Todo List</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <TodoForm onSubmit={handleAddTask} editingTask={editingTask} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div>
          <h2 className="text-2xl mb-2">🔥 Important</h2>
          <div className="space-y-4">
            {importantTasks.map((task) => (
              <TodoCard
                key={task.id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                color="bg-red-200 text-black"
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl mb-2">💤 Normal</h2>
          <div className="space-y-4">
            {normalTasks.map((task) => (
              <TodoCard
                key={task.id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                color="bg-blue-200 text-black"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
