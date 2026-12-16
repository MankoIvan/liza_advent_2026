import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { takePasswordFromUrl } from './access'
import App from './App'
import { GlobalStyle } from './App/styles'
import { AuthGate } from './components/AuthGate'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GlobalStyle />
    <AuthGate initialPassword={takePasswordFromUrl()}>
      {(role, onOpenWelcome, onSignOut, tour, entering) => <App entering={entering} tour={tour} role={role} onOpenWelcome={onOpenWelcome} onSignOut={onSignOut} />}
    </AuthGate>
  </StrictMode>,
)
