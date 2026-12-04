import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api, { login as apiLogin } from '../services/api'
import { logout as authServiceLogout } from '../services/authService'
import { getSupabaseSession, supabase } from '../services/supabaseAuth'

const AuthContext = createContext(null)

function clearLegacySession() {
  authServiceLogout(false)
  delete api.defaults.headers.common.Authorization
}

async function clearSupabaseSession() {
  if (await getSupabaseSession()) {
    const { error } = await supabase.auth.signOut({ scope: 'local' })
    if (error) throw error
  }
}

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const isAdmin = ['ADMIN', 'SUPER_ADMIN'].includes(user?.role)

  useEffect(() => {
    let mounted = true
    async function hydrate() {
      try {
        if (!localStorage.getItem('access_token') && !await getSupabaseSession()) return
        const { data } = await api.get('auth/users/me/')
        if (mounted) setUser(data)
      } catch (error) {
        if (mounted && [401, 403].includes(error.response?.status)) {
          clearLegacySession()
          await clearSupabaseSession().catch(() => {})
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }
    hydrate()
    return () => { mounted = false }
  }, [])

  async function login(identifier, password, provider = 'django') {
    try {
      if (provider === 'supabase') {
        clearLegacySession()
        const { error } = await supabase.auth.signInWithPassword({ email: identifier, password })
        if (error) throw error
      } else {
        await clearSupabaseSession()
        await apiLogin(identifier, password)
      }
      const { data } = await api.get('auth/users/me/')
      setUser(data)
      return { user: data }
    } catch (error) {
      clearLegacySession()
      await clearSupabaseSession().catch(() => {})
      setUser(null)
      throw error
    }
  }

  async function logout() {
    try {
      await clearSupabaseSession()
    } catch {
      return
    }
    clearLegacySession()
    setUser(null)
    navigate('/login', { replace: true })
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), isAdmin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}

export default AuthContext
