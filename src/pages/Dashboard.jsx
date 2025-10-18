import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useStore } from '@/store/useStore'
import { logoutUser } from '@/lib/auth'
import { getUserPitches, deletePitch } from '@/lib/database'

export default function Dashboard() {
  const navigate = useNavigate()
  const user = useStore((state) => state.user)
  const [pitches, setPitches] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    loadPitches()
  }, [user])

  const loadPitches = async () => {
    if (!user) return
    setLoading(true)
    const userPitches = await getUserPitches(user.uid)
    setPitches(userPitches)
    setLoading(false)
  }

  const handleLogout = async () => {
    await logoutUser()
    navigate('/')
  }

  const handleDelete = async (pitchId) => {
    if (!confirm('Are you sure you want to delete this pitch?')) return
    const result = await deletePitch(pitchId)
    if (result.success) setPitches(pitches.filter((p) => p.id !== pitchId))
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/dashboard" className="text-2xl font-bold text-purple-600">⚡ PitchCraft</Link>
          <button onClick={handleLogout} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">Logout</button>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome Back! 👋</h1>
          <p className="text-lg text-gray-600 mb-8">Apne pitches ko manage karo ya naya pitch banao</p>
          <Link to="/create" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-bold text-lg hover:shadow-xl transition">Create New Pitch ✨</Link>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Pitches ({pitches.length})</h2>
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
              <p className="mt-4 text-gray-600">Loading...</p>
            </div>
          ) : pitches.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No Pitches Yet</h3>
              <p className="text-gray-600 mb-6">Abhi tak koi pitch nahi banaya? Let's create your first one!</p>
              <Link to="/create" className="btn-primary inline-block">Create Your First Pitch</Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pitches.map((pitch) => (
                <div key={pitch.id} className="bg-white rounded-xl shadow-lg p-6 card-hover">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{pitch.pitchData.startupName}</h3>
                    <p className="text-sm text-purple-600 font-medium mb-2">{pitch.pitchData.tagline}</p>
                    <p className="text-sm text-gray-600 line-clamp-3">{pitch.pitchData.elevatorPitch}</p>
                  </div>
                  <div className="mb-4 pb-4 border-b">
                    <p className="text-xs text-gray-500">Industry: <span className="font-medium">{pitch.ideaData.industry}</span></p>
                    <p className="text-xs text-gray-500">Created: {new Date(pitch.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/pitch/${pitch.id}`} className="flex-1 text-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition text-sm font-medium">View</Link>
                    <button onClick={() => handleDelete(pitch.id)} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
