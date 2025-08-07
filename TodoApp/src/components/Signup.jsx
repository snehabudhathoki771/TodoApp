import { useState } from "react";

export default function Signup({ onSignup }) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSignup = () => {
    if (!email || !password || !username) {
      setError("All fields are required.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.email === email)) {
      setError("Email already registered.");
      return;
    }

    users.push({ email, username, password });
    localStorage.setItem("users", JSON.stringify(users));
    onSignup(email);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-neutral-900 rounded">
      <h2 className="text-center text-xl font-bold mb-4">Todo App</h2>
      <p className="text-center mb-4">Create a new account</p>
<input
  type="text"
  placeholder="Username"
  className="w-full p-2 mb-2 rounded 
    bg-gray-800 text-gray-100 placeholder-gray-400 
    border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
/>
<input
  type="email"
  placeholder="Email"
  className="w-full p-2 mb-2 rounded 
    bg-gray-800 text-gray-100 placeholder-gray-400 
    border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
/>
<input
  type="password"
  placeholder="Password"
  className="w-full p-2 mb-2 rounded 
    bg-gray-800 text-gray-100 placeholder-gray-400 
    border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
/>
<input
  type="password"
  placeholder="Confirm Password"
  className="w-full p-2 mb-4 rounded 
    bg-gray-800 text-gray-100 placeholder-gray-400 
    border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
/>

      {error && <p className="text-red-500 mb-2">{error}</p>}
      <button
        className="w-full bg-white text-black py-2 rounded"
        onClick={handleSignup}
      >
        Sign Up
      </button>
    </div>
  );
}
