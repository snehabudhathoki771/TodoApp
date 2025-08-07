import { useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

export default function TodoList() {
  const { user, logout } = useAuth();
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("normal");

  const key = `todos_${user}`;

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(key) || "[]");
    setTodos(stored);
  }, [key]);

  const saveTodos = (newTodos) => {
    setTodos(newTodos);
    localStorage.setItem(key, JSON.stringify(newTodos));
  };

  const addTodo = () => {
    if (!title) return;
    const newTodo = { id: Date.now(), title, desc, priority };
    saveTodos([...todos, newTodo]);
    setTitle("");
    setDesc("");
    setPriority("normal");
  };

  const deleteTodo = (id) => {
    saveTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Todo List</h2>
          <button
            onClick={logout}
            className="bg-gray-800 text-gray-100 px-3 py-1 rounded hover:bg-gray-700"
          >
            Logout
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <input
            type="text"
            placeholder="Title"
            className="flex-1 p-2 rounded 
              bg-gray-800 text-gray-100 placeholder-gray-400 
              border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Description"
            className="flex-1 p-2 rounded 
              bg-gray-800 text-gray-100 placeholder-gray-400 
              border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="p-2 rounded 
              bg-gray-800 text-gray-100 border border-gray-700 
              focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="normal">Normal</option>
            <option value="important">Important</option>
          </select>

          <button
            onClick={addTodo}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>

        {todos.map(todo => (
          <div key={todo.id} className="bg-gray-900 p-4 rounded mb-2 text-white">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg">{todo.title}</h3>
                <p className="text-gray-300">{todo.desc}</p>
              </div>
              <span className={`ml-4 px-2 py-1 rounded text-sm font-medium ${
                todo.priority === "important"
                  ? "bg-red-600 text-white"
                  : "bg-gray-700 text-gray-300"
              }`}>
                {todo.priority}
              </span>
            </div>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="mt-3 bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
