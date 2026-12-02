
import { useState } from 'react'

function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message)
      }

      localStorage.setItem('adminToken', result.token)
      localStorage.setItem('adminInfo', JSON.stringify(result.admin))

      alert('Admin login successful!')

    } catch (error) {
      alert(error.message || 'Login failed. Please try again.')
    }
  }

  return (
    <div className="admin-login">
      <h1>Admin Login</h1>
      <p>Sign in to manage Code2Chill</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="password-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '🙈' : '👁'}
          </button>
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default AdminLogin
