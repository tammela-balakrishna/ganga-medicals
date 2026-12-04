import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AuthPage, PasswordField } from '../../components/AuthPage'

import api from '../../services/api'
import { getSupabaseSession, supabase } from '../../services/supabaseAuth'


export default function ResetPassword() {
  const { uid, token } = useParams()

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false)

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

    if (data.new_password) {
      return Array.isArray(data.new_password)
        ? data.new_password.join(' ')
        : String(data.new_password)
    }

    if (typeof data === 'object') {
      const messages = Object.values(data)
        .flat()
        .map(String)

      if (messages.length) {
        return messages.join(' ')
      }
    }

    return 'Unable to reset your password.'
  }


  const submit = async (e) => {
    e.preventDefault()

    setError('')

    if ((!uid || !token) && !supabase) {
      setError('Invalid or incomplete password reset link.')
      return
    }

    if (password.length < 8) {
      setError(
        'Password must contain at least 8 characters.'
      )
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      if (uid && token) {
        await api.post('auth/users/reset_password_confirm/', { uid, token, new_password: password })
      } else {
        if (!await getSupabaseSession()) throw new Error('This reset link is invalid or expired.')
        const { error } = await supabase.auth.updateUser({ password })
        if (error) throw error
      }

      setSuccess(true)
    } catch (err) {
      console.error(
        'Password reset failed:',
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
    <AuthPage title="Set a new password">
      {success ? (
        <div className="flow-stack">
          <p role="status">Your password has been reset.</p>
          <Link className="button-primary" to="/login">Sign in</Link>
        </div>
      ) : (
        <form className="flow-stack" onSubmit={submit}>
          <p className="text-sm text-slate-600">Use at least 8 characters.</p>
          <PasswordField label="New password" required minLength={8} autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} visible={showPassword} onToggle={() => setShowPassword(value => !value)} />
          <PasswordField label="Confirm password" required minLength={8} autoComplete="new-password" value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} visible={showConfirmPassword} onToggle={() => setShowConfirmPassword(value => !value)} />
          {error && <p className="action-error" role="alert">{error}</p>}
          <button className="button-primary" type="submit" disabled={loading}>{loading ? 'Saving…' : 'Save password'}</button>
          <Link className="text-button" to="/login">Back to sign in</Link>
        </form>
      )}
    </AuthPage>
  )
}
