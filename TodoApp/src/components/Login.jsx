import { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      onLogin(email);
    } else {
      setError("Invalid credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-md p-6 bg-neutral-900 rounded shadow">
        <h2 className="text-center text-2xl font-bold mb-4">Todo App</h2>
        <p className="text-center mb-4 text-gray-300">Login to your account</p>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-2 rounded 
            bg-gray-800 text-gray-100 placeholder-gray-400 
            border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-4 rounded 
            bg-gray-800 text-gray-100 placeholder-gray-400 
            border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <button
          className="w-full bg-white text-black py-2 rounded hover:bg-gray-200"
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}
