import { useState } from 'react'
import flagsmith from '@flagsmith/flagsmith'
import { useExperiment } from '@flagsmith/flagsmith/react'

const DEFAULT_HEADLINE = 'AI-powered study planner with smart reminders'

export default function App() {
  const flag = useExperiment('hero_headline')
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  console.log('hero_headline flag:', flag) // debugging ke liye, baad mein hata dena

  const headline = flag?.value ? String(flag.value) : DEFAULT_HEADLINE

  const handleJoin = () => {
    if (!email.includes('@')) return
    flagsmith.trackEvent('waitlist_signup') // metric ka event name yahi rakhna
    setJoined(true)
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
      <h1 style={{ fontSize: 44, lineHeight: 1.15 }}>{headline}</h1>
      <p style={{ fontSize: 18, opacity: 0.75 }}>
        Join the waitlist and get early access.
      </p>
      {joined ? (
        <p style={{ fontSize: 20 }}>You're on the list! 🎉</p>
      ) : (
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 24 }}>
          <input
            type="email"
            placeholder="you@college.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: '12px 16px', fontSize: 16, minWidth: 240 }}
          />
          <button onClick={handleJoin} style={{ padding: '12px 20px', fontSize: 16 }}>
            Join the waitlist
          </button>
        </div>
      )}
    </div>
  )
}