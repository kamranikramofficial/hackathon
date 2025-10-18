import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser } from '@/lib/auth'

export default function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (password !== confirmPassword) return setError('Passwords do not match')
    if (password.length < 6) return setError('Password must be at least 6 characters')
    setLoading(true)
    const result = await registerUser(email, password, name)
    if (result.success) navigate('/dashboard')
    else setError(result.error || 'Registration failed. Please try again.')
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="text-4xl font-bold text-purple-600">⚡ PitchCraft</Link>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">Create Your Account 🎉</h2>
          <p className="mt-2 text-gray-600">Nayi account banao | Sign up to get started</p>
        </div>

        <div className="bg-white py-8 px-6 shadow-xl rounded-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>}

            <div>
              <label htmlFor="name" className="label-text">Full Name</label>
              <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="Your Name" />
            </div>

            <div>
              <label htmlFor="email" className="label-text">Email Address</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="your@email.com" />
            </div>

            <div>
              <label htmlFor="password" className="label-text">Password</label>
              <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" placeholder="••••••••" minLength={6} />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="label-text">Confirm Password</label>
              <input id="confirmPassword" type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input-field" placeholder="••••••••" minLength={6} />
            </div>

            <button type="submit" disabled={loading} className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Creating Account...' : 'Create Account 🚀'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            Pehle se account hai? | Already have an account?{' '}
            <Link to="/login" className="font-semibold text-purple-600 hover:text-purple-700">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
