import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthPage } from '../../components/AuthPage'

import api from '../../services/api'
import { supabase } from '../../services/supabaseAuth'


export default function ForgotPassword() {

  const [provider, setProvider] = useState(supabase ? 'supabase' : 'django')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')


  const getErrorMessage = (err) => {

    const data = err?.response?.data

    if (!data) {
      return (
        err?.message ||
        'Unable to connect to the server.'
      )
    }

    if (data.detail) {
      return String(data.detail)
    }

    if (data.email) {
      return Array.isArray(data.email)
        ? data.email.join(' ')
        : String(data.email)
    }

    if (typeof data === 'object') {

      const messages = Object.values(data)
        .flat()
        .map(String)

      if (messages.length) {
        return messages.join(' ')
      }
    }

    return 'Unable to process your request.'
  }


  const submit = async (e) => {

    e.preventDefault()

    setError('')
    setSuccess(false)

    if (!email.trim()) {
      setError('Please enter your email address.')
      return
    }

    setLoading(true)

    try {

      /*
       * Djoser password reset endpoint
       *
       * POST:
       * /api/auth/users/reset_password/
       */

      if (provider === 'supabase') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        })
        if (error) throw error
      } else {
        await api.post('auth/users/reset_password/', { email: email.trim() })
      }

      setSuccess(true)

    } catch (err) {

      console.error(
        'Password reset request failed:',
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
    <AuthPage title="Reset password">
      <form className="flow-stack" onSubmit={submit}>
        {supabase && (
          <label className="store-field">
            Account type
            <select value={provider} onChange={event => { setProvider(event.target.value); setSuccess(false) }}>
              <option value="supabase">Email sign-in</option>
              <option value="django">Existing username</option>
            </select>
          </label>
        )}
        <p className="text-sm text-slate-600">Enter the email associated with your account.</p>
        <label className="store-field">
          Email address
          <input required type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} />
        </label>
        {success && <p className="text-sm text-emerald-700" role="status">If an account exists for this email, a password reset link has been sent.</p>}
        {error && <p className="action-error" role="alert">{error}</p>}
        <button className="button-primary" type="submit" disabled={loading}>{loading ? 'Sending…' : 'Send reset link'}</button>
        <Link className="text-button" to="/login">Back to sign in</Link>
      </form>
    </AuthPage>
  )
}
