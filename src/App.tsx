import { useState } from 'react'
import flagsmith from '@flagsmith/flagsmith'
import { useExperiment } from '@flagsmith/flagsmith/react'

const DEFAULT_HEADLINE = 'AI-powered study planner with smart reminders'

export default function App() {
  const flag = useExperiment('hero_headline')
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const headline = flag?.value ? String(flag.value) : DEFAULT_HEADLINE

  const handleJoin = () => {
    if (!email.includes('@')) return
    flagsmith.trackEvent('waitlist_signup') // naam metric se match hona chahiye
    setJoined(true)
  }

  return (
    <div className="page">
      <span className="badge">📚 Early access · Free for students</span>
      <h1 className="headline">{headline}</h1>
      <p className="sub">Join the waitlist and be the first to try it.</p>

      {joined ? (
        <div className="success">You're on the list! 🎉</div>
      ) : (
        <div className="form">
          <input
            type="email"
            placeholder="you@college.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={handleJoin}>Join the waitlist</button>
        </div>
      )}

      <div className="features">
        <div className="feature">
          <h3>🗓️ Daily plan</h3>
          <p>A study schedule built around your exam dates and free hours.</p>
        </div>
        <div className="feature">
          <h3>⏰ Smart reminders</h3>
          <p>Nudges at the right time, so revision never piles up.</p>
        </div>
        <div className="feature">
          <h3>📈 Progress tracking</h3>
          <p>See what you have covered and what still needs attention.</p>
        </div>
      </div>

      <p className="footer">Built for the WeMakeDevs × Flagsmith hackathon</p>
    </div>
  )
}