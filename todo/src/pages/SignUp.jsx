import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const SignUp = () => {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) return alert("Passwords don't match")

    localStorage.setItem('user', JSON.stringify({
      fullName: form.fullName,
      email: form.email,
      password: form.password,
    }))
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-2">Sign Up</h2>
        <p className="text-gray-600 mb-6">Create an account to start managing your todos</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter your full name" className="w-full p-2 border rounded bg-gray-50" required />
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter your email" className="w-full p-2 border rounded bg-gray-50" required />
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Enter your password" className="w-full p-2 border rounded bg-gray-50" required />
          <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm your password" className="w-full p-2 border rounded bg-gray-50" required />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Sign Up</button>
        </form>
        <p className="mt-4 text-center text-sm">Already have an account? <Link to="/login" className="text-blue-600">Login</Link></p>
      </div>
    </div>
  )
}

export default SignUp
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const SignUp = () => {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) return alert("Passwords don't match")

    localStorage.setItem('user', JSON.stringify({
      fullName: form.fullName,
      email: form.email,
      password: form.password,
    }))
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-2">Sign Up</h2>
        <p className="text-gray-600 mb-6">Create an account to start managing your todos</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter your full name" className="w-full p-2 border rounded bg-gray-50" required />
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter your email" className="w-full p-2 border rounded bg-gray-50" required />
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Enter your password" className="w-full p-2 border rounded bg-gray-50" required />
          <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm your password" className="w-full p-2 border rounded bg-gray-50" required />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Sign Up</button>
        </form>
        <p className="mt-4 text-center text-sm">Already have an account? <Link to="/login" className="text-blue-600">Login</Link></p>
      </div>
    </div>
  )
}

export default SignUp
