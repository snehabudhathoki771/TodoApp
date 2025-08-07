// src/components/TodoCard.jsx
export default function TodoCard({ task, onEdit, onDelete, color }) {
  return (
    <div className={`p-4 rounded shadow ${color}`}>
      <h3 className="text-xl font-bold">{task.title}</h3>
      <p className="text-sm">{task.desc}</p>
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => onEdit(task)}
          className="bg-yellow-400 px-2 py-1 rounded"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-400 px-2 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
