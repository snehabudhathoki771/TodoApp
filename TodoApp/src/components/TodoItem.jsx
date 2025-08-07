import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div className="flex justify-between items-center bg-gray-100 p-2 my-2 rounded">
      <span
        onClick={() => onToggle(todo.id)}
        className={`cursor-pointer ${todo.completed ? 'line-through text-gray-500' : ''}`}
      >
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)} className="text-red-500 font-bold">X</button>
    </div>
  );
};

export default TodoItem;
