import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import flagsmith from '@flagsmith/flagsmith'
import { FlagsmithProvider } from '@flagsmith/flagsmith/react'
import './index.css'
import App from './App.tsx'

// Har visitor ko ek unique ID milti hai, jo browser mein yaad rehti hai
function getVisitorId() {
  try {
    let id = localStorage.getItem('visitor_id')
    if (!id) {
      id = 'visitor_' + crypto.randomUUID()
      localStorage.setItem('visitor_id', id)
    }
    return id
  } catch {
    return 'visitor_' + Math.random().toString(36).slice(2)
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FlagsmithProvider
      options={{
        environmentID: '5XpwuF57kdPNXBwuSRwYwj',
        identity: getVisitorId(),
        enableEvents: true,
      }}
      flagsmith={flagsmith}
    >
      <App />
    </FlagsmithProvider>
  </StrictMode>,
)