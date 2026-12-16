import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// The production build generates ./pendo-build.js before bundling. The glob keeps
// the dev server working when the generated module doesn't exist yet.
const pendoBuild = import.meta.glob<{ buildId: string }>('./pendo-build.js', {
  eager: true,
})['./pendo-build.js']

pendo.initialize({
  visitor: {
    id: '',
  },
  ...(pendoBuild ? { buildId: pendoBuild.buildId } : {}),
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
