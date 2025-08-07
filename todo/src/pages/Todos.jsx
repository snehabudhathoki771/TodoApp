import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      navigate('/login');
      return;
    }
    
    const userObj = JSON.parse(savedUser);
    setUser(userObj);
    
    const savedTodos = localStorage.getItem(`todos_${userObj.id}`);
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, [navigate]);

  const saveTodos = (updatedTodos) => {
    if (user) {
      localStorage.setItem(`todos_${user.id}`, JSON.stringify(updatedTodos));
      setTodos(updatedTodos);
    }
  };

  const addTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim() && user) {
      const newTodoItem = {
        id: Date.now().toString(),
        text: newTodo.trim(),
        completed: false,
        userId: user.id
      };
      const updatedTodos = [...todos, newTodoItem];
      saveTodos(updatedTodos);
      setNewTodo('');
    }
  };

  const deleteTodo = (id) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    saveTodos(updatedTodos);
  };

  const toggleComplete = (id) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos(updatedTodos);
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = () => {
    if (editText.trim() && editingId) {
      const updatedTodos = todos.map(todo =>
        todo.id === editingId ? { ...todo, text: editText.trim() } : todo
      );
      saveTodos(updatedTodos);
      setEditingId(null);
      setEditText('');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const logout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg border shadow-sm mb-6">
          <div className="p-6 flex items-center justify-between border-b">
            <h1 className="text-2xl font-semibold">My Todos</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
              <button 
                onClick={logout}
                className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Logout
              </button>
            </div>
          </div>
          <div className="p-6">
            <form onSubmit={addTodo} className="flex gap-2">
              <input
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Add a new todo..."
                className="flex-1 h-10 px-3 py-2 border border-gray-300 rounded-md bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button 
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Add
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-2">
          {todos.length === 0 ? (
            <div className="bg-white rounded-lg border shadow-sm">
              <div className="p-6 text-center text-gray-500">
                No todos yet. Add one above to get started!
              </div>
            </div>
          ) : (
            todos.map((todo) => (
              <div key={todo.id} className={`bg-white rounded-lg border shadow-sm ${todo.completed ? 'opacity-60' : ''}`}>
                <div className="p-4">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleComplete(todo.id)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center text-sm ${
                        todo.completed
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'border-gray-300 hover:border-blue-600'
                      }`}
                    >
                      {todo.completed && '✓'}
                    </button>
                    
                    <div className="flex-1">
                      {editingId === todo.id ? (
                        <div className="flex gap-2">
                          <input
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="flex-1 h-8 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                          />
                          <button 
                            onClick={saveEdit}
                            className="px-2 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                          >
                            Save
                          </button>
                          <button 
                            onClick={cancelEdit}
                            className="px-2 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <span className={todo.completed ? 'line-through' : ''}>
                          {todo.text}
                        </span>
                      )}
                    </div>

                    {editingId !== todo.id && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => startEdit(todo.id, todo.text)}
                          className="px-2 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteTodo(todo.id)}
                          className="px-2 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Todos;