import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '@/lib/auth'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await loginUser(email, password)
    if (result.success) {
      navigate('/dashboard')
    } else {
      setError(result.error || 'Login failed. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="text-4xl font-bold text-purple-600">⚡ PitchCraft</Link>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">Welcome Back! 👋</h2>
          <p className="mt-2 text-gray-600">Apne account mein login karo | Sign in to your account</p>
        </div>

        <div className="bg-white py-8 px-6 shadow-xl rounded-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>
            )}

            <div>
              <label htmlFor="email" className="label-text">Email Address</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="your@email.com" />
            </div>

            <div>
              <label htmlFor="password" className="label-text">Password</label>
              <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" placeholder="••••••••" />
            </div>

            <button type="submit" disabled={loading} className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Signing in...' : 'Sign In 🚀'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            Nayi account chahiye? | Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-purple-600 hover:text-purple-700">Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
