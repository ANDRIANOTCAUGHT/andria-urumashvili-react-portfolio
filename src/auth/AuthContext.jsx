/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { login as apiLogin, me as apiMe, register as apiRegister } from '../api/auth'
import { clearSession, getToken, getUser, saveSession } from './storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getUser)
  const [token, setToken] = useState(getToken)
  const [bootstrapping, setBootstrapping] = useState(() => Boolean(getToken()))

  // გვერდის გადატვირთვისას ტოკენს სერვერთან ვამოწმებთ
  useEffect(() => {
    if (!getToken()) return
    let active = true
    apiMe()
      .then(({ user: fresh }) => {
        if (!active) return
        saveSession({ token: getToken(), user: fresh })
        setUser(fresh)
        setToken(getToken())
      })
      .catch(() => {
        if (!active) return
        clearSession()
        setUser(null)
        setToken(null)
      })
      .finally(() => {
        if (active) setBootstrapping(false)
      })
    return () => {
      active = false
    }
  }, [])

  // 401 პასუხი სერვერიდან → სესია იხურება
  useEffect(() => {
    function onExpired() {
      setUser(null)
      setToken(null)
    }
    window.addEventListener('auth:expired', onExpired)
    return () => window.removeEventListener('auth:expired', onExpired)
  }, [])

  const login = useCallback(async (credentials) => {
    const session = await apiLogin(credentials)
    saveSession(session)
    setUser(session.user)
    setToken(session.token)
    return session.user
  }, [])

  const register = useCallback(async (payload) => {
    const session = await apiRegister(payload)
    saveSession(session)
    setUser(session.user)
    setToken(session.token)
    return session.user
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
    setToken(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      bootstrapping,
      login,
      register,
      logout,
    }),
    [user, token, bootstrapping, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth უნდა გამოიყენოთ AuthProvider-ის შიგნით')
  return ctx
}
