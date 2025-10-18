import { Link } from 'react-router-dom'
import { isFirebaseConfigured } from '@/lib/firebase'

export default function Home() {
  return (
    <div className="min-h-screen">
      {!isFirebaseConfigured && (
        <div className="bg-yellow-50 border-b border-yellow-200 text-yellow-800">
          <div className="container mx-auto px-6 py-3 text-sm">
            Missing Firebase environment variables. Open <code>.env</code> and fill VITE_FIREBASE_* keys, then restart. See <strong>GEMINI_API_SETUP.md</strong> for help.
          </div>
        </div>
      )}
      <div className="gradient-bg text-white">
        <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
          <div className="text-2xl font-bold">⚡ PitchCraft</div>
          <div className="space-x-4">
            <Link to="/login" className="px-6 py-2 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition">Login</Link>
            <Link to="/register" className="px-6 py-2 bg-purple-700 text-white rounded-lg font-semibold hover:bg-purple-800 transition">Sign Up</Link>
          </div>
        </nav>

        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">💼 Tumhara AI Startup Partner</h1>
          <p className="text-xl md:text-2xl mb-4 opacity-90">Your AI Startup Partner</p>
          <p className="text-lg md:text-xl mb-8 opacity-80 max-w-3xl mx-auto">
            Apne startup ideas ko professional pitch mein convert karo — bas ek click mein! 🚀
            <br />
            Transform your startup ideas into professional pitches in just one click!
          </p>
          <Link to="/register" className="inline-block px-8 py-4 bg-white text-purple-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-2xl">
            Get Started Free ✨
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Kya Milega? | What You Get</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg card-hover text-center">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Smart Names & Taglines</h3>
            <p className="text-gray-600">Creative startup names aur catchy taglines generate karo</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg card-hover text-center">
            <div className="text-5xl mb-4">🧩</div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Elevator Pitch</h3>
            <p className="text-gray-600">2-3 sentences mein apne startup ko explain karo</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg card-hover text-center">
            <div className="text-5xl mb-4">👥</div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Target Audience</h3>
            <p className="text-gray-600">Apne ideal customers ko identify karo</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg card-hover text-center">
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">Landing Page Copy</h3>
            <p className="text-gray-600">Ready-to-use website content instantly</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Kaise Kaam Karta Hai? | How It Works</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xl">1</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">Apna Idea Likho | Enter Your Idea</h3>
                <p className="text-gray-600">Bas apne startup ka basic idea aur industry bata do</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xl">2</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">AI Magic ✨</h3>
                <p className="text-gray-600">Gemini AI tumhara idea samajh kar complete pitch generate karta hai</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xl">3</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">Export & Share 🚀</h3>
                <p className="text-gray-600">Apne pitch ko save karo, export karo ya share karo</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-800">Ready to Build Your Pitch? 💡</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">Join thousands of students and founders who are turning their ideas into reality</p>
        <Link to="/register" className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-bold text-lg hover:shadow-xl transition">Start Creating Now - It's Free! 🎉</Link>
      </div>

      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-lg mb-2">💼 PitchCraft - AI ke zariye apne ideas ko duniya ke samne rakho</p>
          <p className="text-sm opacity-75">Made with ❤️ for aspiring founders and students</p>
        </div>
      </footer>
    </div>
  )
}
