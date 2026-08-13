import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import { useNavigate } from 'react-router-dom'

import api, {
  login as apiLogin,
} from '../services/api'

import {
  logout as authServiceLogout,
} from '../services/authService'


const AuthContext = createContext(null)


export function AuthProvider({ children }) {

  const navigate = useNavigate()


  // =====================================================
  // STATE
  // =====================================================

  const [user, setUser] = useState(null)

  const [isAuthenticated, setIsAuthenticated] =
    useState(
      !!localStorage.getItem('access_token')
    )

  const [loading, setLoading] =
    useState(true)


  // =====================================================
  // ROLE CHECK
  // =====================================================

  const isAdmin = [
    'ADMIN',
    'SUPER_ADMIN',
  ].includes(
    user?.role || ''
  )


  // =====================================================
  // SET AUTHORIZATION HEADER
  // =====================================================

  const setAuthToken = (token) => {

    if (token) {

      api.defaults.headers.common.Authorization =
        `Bearer ${token}`

    } else {

      delete api.defaults.headers.common.Authorization

    }
  }


  // =====================================================
  // CLEAR AUTHENTICATION
  // =====================================================

  const clearAuth = () => {

    try {

      authServiceLogout(false)

    } catch (error) {

      console.error(
        'Logout service error:',
        error
      )
    }


    setAuthToken(null)

    setIsAuthenticated(false)

    setUser(null)
  }


  // =====================================================
  // GET CURRENT USER
  // =====================================================

  const fetchCurrentUser = async () => {

    try {

      const response =
        await api.get(
          'auth/users/me/'
        )


      const currentUser =
        response.data


      setUser(currentUser)

      setIsAuthenticated(true)


      return currentUser

    } catch (error) {

      console.error(
        'Failed to fetch current user:',
        error
      )


      /*
       * api.js already attempts JWT refresh
       * when the access token has expired.
       *
       * If we reach here, authentication
       * could not be restored.
       */

      clearAuth()

      return null
    }
  }


  // =====================================================
  // RESTORE LOGIN AFTER PAGE REFRESH
  // =====================================================

  useEffect(() => {

    let mounted = true


    const hydrate = async () => {

      const token =
        localStorage.getItem(
          'access_token'
        )


      /*
       * No token
       */

      if (!token) {

        if (mounted) {
          setLoading(false)
        }

        return
      }


      /*
       * Set JWT before calling /me/
       */

      setAuthToken(token)


      try {

        await fetchCurrentUser()

      } finally {

        if (mounted) {
          setLoading(false)
        }

      }
    }


    hydrate()


    /*
     * Cleanup
     */

    return () => {
      mounted = false
    }

  }, [])


  // =====================================================
  // LOGIN
  // =====================================================

  const login = async (
    username,
    password
  ) => {

    try {

      /*
       * Request JWT
       */

      const data =
        await apiLogin(
          username,
          password
        )


      /*
       * Get saved access token
       */

      const token =
        localStorage.getItem(
          'access_token'
        )


      if (!token) {

        throw new Error(
          'Login succeeded but access token was not found.'
        )
      }


      /*
       * Set Axios authorization
       */

      setAuthToken(token)


      /*
       * Get logged-in user
       */

      const currentUser =
        await fetchCurrentUser()


      if (!currentUser) {

        throw new Error(
          'Unable to load user profile.'
        )
      }


      /*
       * Return both JWT response
       * and current user.
       */

      return {
        ...data,
        user: currentUser,
      }

    } catch (error) {

      console.error(
        'Login error:',
        error
      )


      clearAuth()

      throw error
    }
  }


  // =====================================================
  // LOGOUT
  // =====================================================

  const logout = () => {

    clearAuth()


    navigate(
      '/login',
      {
        replace: true,
      }
    )
  }


  // =====================================================
  // CONTEXT VALUE
  // =====================================================

  const value = {
    user,
    isAuthenticated,
    isAdmin,
    loading,
    login,
    logout,
  }


  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}


// =====================================================
// useAuth HOOK
// =====================================================

export function useAuth() {

  const context =
    useContext(AuthContext)


  if (!context) {

    throw new Error(
      'useAuth must be used inside AuthProvider'
    )
  }


  return context
}


export default AuthContext