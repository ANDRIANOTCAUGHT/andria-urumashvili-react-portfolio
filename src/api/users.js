import client from './client'

// GET /api/users — ბექენდი აბრუნებს { count, data: [...] }
export async function getUsers({ signal } = {}) {
  const { data } = await client.get('/api/users', { signal })
  return Array.isArray(data?.data) ? data.data : []
}
