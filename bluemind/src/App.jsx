import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './sections/navbar'
import Hero from './sections/hero'
import Visuals from './sections/visuals'
import Model from './sections/model'

// Loading Component
const LoadingScreen = () => (
  <div className="fixed inset-0 bg-gradient-to-br from-blue-900 via-slate-800 to-teal-900 flex items-center justify-center z-50">
    <div className="text-center">
      <div className="relative">
        <div className="w-24 h-24 border-4 border-blue-300 border-t-white rounded-full animate-spin mx-auto mb-8"></div>
        <div className="absolute inset-0 w-24 h-24 border-4 border-transparent border-b-teal-400 rounded-full animate-ping mx-auto"></div>
      </div>
      <div className="text-white text-2xl font-bold mb-4">BlueMind</div>
      <div className="text-blue-300 text-lg">Loading Marine Intelligence...</div>
      <div className="mt-4 flex justify-center space-x-2">
        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
        <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
      </div>
    </div>
  </div>
);

function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(59,130,246,0.15)_1px,_transparent_0)] bg-[size:20px_20px]"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="relative z-10">
        {activeSection === 'home' && <Hero />}
        {activeSection === 'analytics' && (
          <div className="container mx-auto px-6 py-12">
            <Visuals />
          </div>
        )}
        {activeSection === 'models' && (
          <div className="container mx-auto px-6 py-12">
            <Model />
          </div>
        )}
      </main>
    </div>
  )
}

export default App
