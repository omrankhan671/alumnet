import './styles.css'
import { initApp } from './app.js'

// Start the app
initApp().catch(err => {
  console.error('Failed to initialize app', err)
  const root = document.getElementById('app')
  if (root) root.innerHTML = '<p class="error">Failed to initialize the 3D app. See console for details.</p>'
})
