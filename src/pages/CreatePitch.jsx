import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useStore } from '@/store/useStore'
import { generatePitch } from '@/lib/gemini'
import { savePitch } from '@/lib/database'

export default function CreatePitch() {
  const navigate = useNavigate()
  const user = useStore((state) => state.user)
  const setCurrentIdea = useStore((s) => s.setCurrentIdea)
  const setCurrentPitch = useStore((s) => s.setCurrentPitch)
  const setIsLoading = useStore((s) => s.setIsLoading)

  const [idea, setIdea] = useState('')
  const [industry, setIndustry] = useState('')
  const [tone, setTone] = useState('professional')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) navigate('/login')
  }, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setIsLoading(true)
    const ideaData = { idea, industry, tone }
    try {
      const pitchData = await generatePitch(ideaData)
      if (user) await savePitch(user.uid, ideaData, pitchData)
      setCurrentIdea(ideaData)
      setCurrentPitch(pitchData)
      navigate('/generated')
    } catch (err) {
      setError(err.message || 'Failed to generate pitch. Please try again.')
    } finally {
      setLoading(false)
      setIsLoading(false)
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-6 py-4">
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold">← Back to Dashboard</Link>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Create Your Pitch ✨</h1>
            <p className="text-lg text-gray-600">Apna startup idea batao aur AI magic ka intezaar karo!</p>
          </div>

          <div className="bg-white rounded-xl shadow-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">{error}</div>}

              <div>
                <label htmlFor="idea" className="label-text">Startup Idea 💡</label>
                <textarea id="idea" required value={idea} onChange={(e) => setIdea(e.target.value)} rows={5} className="input-field resize-none" placeholder="An app that connects students with mentors..." />
                <p className="mt-2 text-sm text-gray-500">Apne idea ko detail mein likho (2-5 sentences)</p>
              </div>

              <div>
                <label htmlFor="industry" className="label-text">Industry 🏭</label>
                <select id="industry" required value={industry} onChange={(e) => setIndustry(e.target.value)} className="input-field">
                  <option value="">Select Industry</option>
                  {['Education','Healthcare','E-commerce','Fintech','Social Media','Transportation','Entertainment','Food & Beverage','Real Estate','Technology','Other'].map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label-text">Tone / لہجہ 🎭</label>
                <div className="grid grid-cols-3 gap-4">
                  {['formal','professional','fun'].map(t => (
                    <button key={t} type="button" onClick={() => setTone(t)} className={`p-4 rounded-lg border-2 transition ${tone === t ? 'border-purple-500 bg-purple-50' : 'border-gray-200 hover:border-purple-300'}`}>
                      <div className="font-semibold capitalize">{t}</div>
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" disabled={loading} className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? 'Generating... AI kaam kar rahi hai ✨' : 'Generate Pitch 🚀'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
