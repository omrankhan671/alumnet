const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export async function getCurrentUser () {
  const token = localStorage.getItem('alumnet_token')
  if (!token) throw new Error('No token')

  const res = await fetch(`${API_BASE}/api/users/me`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  if (!res.ok) throw new Error('Not authenticated')
  const body = await res.json()
  return body.data
}

export async function login (email, password) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  const body = await res.json()
  if (!res.ok) throw new Error(body.error || 'Login failed')
  if (body.data && body.data.token) {
    localStorage.setItem('alumnet_token', body.data.token)
  }
  return body.data.user
}

export function logout () {
  localStorage.removeItem('alumnet_token')
}
