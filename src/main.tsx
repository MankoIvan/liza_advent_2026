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
      {(role) => <App role={role} />}
    </AuthGate>
  </StrictMode>,
)
