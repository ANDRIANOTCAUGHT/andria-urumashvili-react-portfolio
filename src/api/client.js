import axios from 'axios'

// API-ის მისამართი: .env-იდან (VITE_API_URL), ნაგულისხმევად — ლოკალური Express სერვერი.
export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

const client = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: { Accept: 'application/json' },
})

// ერთი ადგილი, სადაც შეცდომა ადამიანურ ტექსტად იქცევა
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      error.userMessage = 'სერვერმა დროულად არ უპასუხა. სცადეთ თავიდან.'
    } else if (!error.response) {
      error.userMessage =
        `სერვერთან დაკავშირება ვერ მოხერხდა. დარწმუნდით, რომ API გაშვებულია: ${API_URL}`
    } else {
      error.userMessage =
        error.response.data?.error ?? `სერვერის შეცდომა (HTTP ${error.response.status}).`
    }
    return Promise.reject(error)
  },
)

export default client
