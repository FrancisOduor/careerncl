import { createContext, useContext, useState, useEffect } from 'react'
import api, { clearToken, setToken } from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setTok] = useState(localStorage.getItem('token'))
  const [user, setUser] = useState(null)

  const fetchMe = async (t) => {
    try {
      const me = await api.get('/api/v1/auth/me/', { headers: { Authorization: `Bearer ${t}` } })
      setUser(me.data)
    } catch (e) { setUser(null) }
  }

  useEffect(() => {
    if (token) fetchMe(token)
    const handler = () => { setTok(null); setUser(null) }
    window.addEventListener('auth:logout', handler)
    return () => window.removeEventListener('auth:logout', handler)
  }, [token])

  const login = async (email, password) => {
    const r = await api.post('/api/v1/auth/token/', { email, password })
    setToken(r.data.access)
    setTok(r.data.access)
    await fetchMe(r.data.access)
    return r.data
  }

  const logout = () => {
    clearToken()
    setTok(null)
    setUser(null)
  }

  const authHeaders = () => token ? { Authorization: `Bearer ${token}` } : {}

  return (
    <AuthContext.Provider value={{ token, user, login, logout, authHeaders, isAuth: !!token }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
