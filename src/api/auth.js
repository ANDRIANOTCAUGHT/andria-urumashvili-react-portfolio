import client from './client'

// POST /api/auth/register → { token, user }
export async function register(payload) {
  const { data } = await client.post('/api/auth/register', payload)
  return data
}

// POST /api/auth/login → { token, user }
export async function login(payload) {
  const { data } = await client.post('/api/auth/login', payload)
  return data
}

// GET /api/auth/me → { user } — ტოკენის შესამოწმებლად გვერდის გადატვირთვისას
export async function me() {
  const { data } = await client.get('/api/auth/me')
  return data
}
