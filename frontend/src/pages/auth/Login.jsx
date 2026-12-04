import React, { useState } from 'react'

import {
  Link,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import { AuthPage, PasswordField } from '../../components/AuthPage'

import { supabase } from '../../services/supabaseAuth'
import { useAuth } from '../../contexts/AuthContext'


export default function Login() {

  const { state } = useLocation()
  const [provider, setProvider] = useState(supabase ? 'supabase' : 'django')
  const [username, setUsername] = useState(state?.registeredUsername ?? '')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] =
    useState(false)

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState('')


  const navigate = useNavigate()
  const auth = useAuth()


  // =====================================================
  // EXTRACT API ERROR
  // =====================================================

  const getErrorMessage = (err) => {

    const data = err?.response?.data


    if (!data) {
      return (
        err?.message ||
        'Unable to connect to the server.'
      )
    }


    // SimpleJWT
    if (data.detail) {
      return String(data.detail)
    }


    // Djoser / DRF non-field errors
    if (data.non_field_errors) {

      return Array.isArray(
        data.non_field_errors
      )
        ? data.non_field_errors.join(' ')
        : String(data.non_field_errors)
    }


    // Django field validation errors
    if (
      typeof data === 'object'
    ) {

      const messages = Object.entries(
        data
      ).flatMap(
        ([field, messages]) => {

          const values = Array.isArray(messages)
            ? messages
            : [messages]

          return values.map(
            (message) =>
              field === 'non_field_errors'
                ? String(message)
                : `${field}: ${message}`
          )
        }
      )


      if (messages.length > 0) {
        return messages.join(' ')
      }
    }


    return 'Invalid username or password.'
  }


  // =====================================================
  // LOGIN
  // =====================================================

  const submit = async (e) => {

    e.preventDefault()


    if (loading) {
      return
    }


    setError('')
    setLoading(true)


    try {

      const result =
        await auth.login(
          username.trim(),
          password,
          provider
        )


      const role =
        result?.user?.role


      // =================================================
      // ADMIN / SUPER ADMIN
      // =================================================

      if (
        role === 'ADMIN' ||
        role === 'SUPER_ADMIN'
      ) {

        navigate(
          '/admin',
          {
            replace: true,
          }
        )

        return
      }


      // =================================================
      // NORMAL AUTHENTICATED USER / STAFF
      // =================================================

      navigate(
        '/products',
        {
          replace: true,
        }
      )

    } catch (err) {

      console.error(
        'Login failed:',
        err
      )

      setError(
        getErrorMessage(err)
      )

    } finally {

      setLoading(false)
    }
  }


  return (
    <AuthPage title="Sign in">
      {state?.registeredUsername && <p className="mb-4 text-sm text-emerald-700" role="status">Customer account created. Sign in to continue.</p>}
      {state?.checkEmail && <p className="mb-4 text-sm text-emerald-700" role="status">Check your email to confirm your account before signing in.</p>}
      <form className="flow-stack" onSubmit={submit}>
        {supabase && (
          <label className="store-field">
            Account type
            <select value={provider} onChange={event => setProvider(event.target.value)}>
              <option value="supabase">Email sign-in</option>
              <option value="django">Existing username</option>
            </select>
          </label>
        )}
        <label className="store-field">
          {provider === 'supabase' ? 'Email address' : 'Username'}
          <input required type={provider === 'supabase' ? 'email' : 'text'} autoComplete="username" value={username} onChange={event => setUsername(event.target.value)} />
        </label>
        <PasswordField label="Password" required autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} visible={showPassword} onToggle={() => setShowPassword(value => !value)} />
        <Link className="text-button" to="/forgot-password">Forgot password?</Link>
        {error && <p className="action-error" role="alert">{error}</p>}
        <button className="button-primary" type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
        <p className="text-sm text-slate-600">New to Ganga Medicals? <Link className="text-button" to="/register">Create an account</Link></p>
      </form>
    </AuthPage>
  )
}
