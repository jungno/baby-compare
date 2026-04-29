const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  })

  if (!res.ok) {
    let message = `API error: ${res.status}`
    try {
      const body = await res.json()
      message = body.message || message
    } catch {
      // ignore
    }
    throw new Error(message)
  }

  return res.json()
}

export function getProducts(params = {}) {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') query.set(key, String(value))
  })
  const qs = query.toString()
  return request(`/api/products${qs ? `?${qs}` : ''}`)
}

export function compareProducts(payload) {
  return request('/api/compare', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
