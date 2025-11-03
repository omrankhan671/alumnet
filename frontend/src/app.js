import { supportsWebGL } from './utils/webglSupport'
import { SceneManager } from './scenes/SceneManager'
import { initScrollAnimations } from './animations/animations'
import { showLoginPanel } from './components/LoginPanel'
import { createEnterButton } from './components/EnterButton'
import { getCurrentUser } from './services/auth'

export async function initApp () {
  const root = document.getElementById('app')
  if (!root) throw new Error('Missing #app root element')

  if (!supportsWebGL()) {
    root.innerHTML = `
      <div class="fallback">
        <h1>AlumNet</h1>
        <p>Your browser doesn't support WebGL. A static experience is provided below.</p>
        <a href="/home.html">Go to static site</a>
      </div>`
    return
  }

  // Create canvas container
  const container = document.createElement('div')
  container.id = 'three-root'
  container.setAttribute('role', 'application')
  root.appendChild(container)

  // Initialize scene manager
  const manager = new SceneManager(container)
  await manager.init()

  // Fetch user to personalize
  let user = null
  try {
    user = await getCurrentUser()
  } catch (err) {
    // not authenticated or error; we'll show login panel
    user = null
  }

  if (!user) {
    showLoginPanel({ onSuccess: async () => {
      // refresh user
      user = await getCurrentUser().catch(() => null)
      if (user) {
        manager.setUser(user)
      }
    }})
  } else {
    manager.setUser(user)
  }

  // Enter Alumnet button
  const enterButton = createEnterButton({ onEnter: () => manager.flyToChapter(1) })
  root.appendChild(enterButton)

  // Init scroll-based animations (GSAP ScrollTrigger)
  initScrollAnimations({ manager })

  // start render loop
  manager.start()
}
