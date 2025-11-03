import { login } from '../services/auth'

export function showLoginPanel ({ onSuccess } = {}) {
  // simple accessible floating login panel
  const existing = document.getElementById('login-panel')
  if (existing) return

  const panel = document.createElement('div')
  panel.id = 'login-panel'
  panel.setAttribute('role', 'dialog')
  panel.setAttribute('aria-label', 'Login to Alumnet')
  panel.innerHTML = `
    <form id="login-form" class="login-form" aria-labelledby="login-title">
      <h2 id="login-title">Sign in to Alumnet</h2>
      <label>Email
        <input name="email" type="email" required />
      </label>
      <label>Password
        <input name="password" type="password" required />
      </label>
      <div class="login-actions">
        <button type="submit">Sign in</button>
      </div>
      <div id="login-error" role="alert" aria-live="polite"></div>
    </form>
  `
  document.body.appendChild(panel)

  const form = panel.querySelector('#login-form')
  const errorEl = panel.querySelector('#login-error')
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    errorEl.textContent = ''
    const formData = new FormData(form)
    const email = formData.get('email')
    const password = formData.get('password')
    try {
      await login(email, password)
      panel.remove()
      if (typeof onSuccess === 'function') onSuccess()
    } catch (err) {
      errorEl.textContent = err.message || 'Login failed'
    }
  })
}
