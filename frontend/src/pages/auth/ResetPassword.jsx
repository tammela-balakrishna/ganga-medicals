import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AuthPage, PasswordField } from '../../components/AuthPage'

import api from '../../services/api'
import { getSupabaseSession, supabase } from '../../services/supabaseAuth'


export default function ResetPassword() {
  const { uid, token } = useParams()
  const hasDjangoParams = Boolean(uid && token)

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false)

  const [checkingLink, setCheckingLink] = useState(!hasDjangoParams)
  const [hasRecoverySession, setHasRecoverySession] = useState(hasDjangoParams)

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (hasDjangoParams) {
      setHasRecoverySession(true)
      setCheckingLink(false)
      return
    }

    if (!supabase) {
      setHasRecoverySession(false)
      setCheckingLink(false)
      return
    }

    let active = true

    const verifySession = async () => {
      try {
        const session = await getSupabaseSession()
        if (!active) return
        if (session) {
          setHasRecoverySession(true)
        }
      } catch (err) {
        console.error('Failed to verify recovery session:', err)
      } finally {
        if (active) {
          setCheckingLink(false)
        }
      }
    }

    verifySession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return
      if (event === 'PASSWORD_RECOVERY' || session) {
        setHasRecoverySession(true)
        setCheckingLink(false)
      }
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [hasDjangoParams])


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

    if (!hasDjangoParams && !supabase) {
      setError('Invalid or incomplete password reset link.')
      return
    }

    if (!hasDjangoParams && !hasRecoverySession) {
      setError('This reset link is invalid or expired.')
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
      if (hasDjangoParams) {
        await api.post('auth/users/reset_password_confirm/', { uid, token, new_password: password })
      } else {
        const session = await getSupabaseSession()
        if (!session && !hasRecoverySession) {
          throw new Error('This reset link is invalid or expired.')
        }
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
      ) : checkingLink ? (
        <div className="flow-stack">
          <p className="text-sm text-slate-600" role="status">Verifying reset link…</p>
        </div>
      ) : !hasDjangoParams && !hasRecoverySession ? (
        <div className="flow-stack">
          <p className="action-error" role="alert">Invalid or incomplete password reset link.</p>
          <Link className="button-primary" to="/forgot-password">Request a new reset link</Link>
          <Link className="text-button" to="/login">Back to sign in</Link>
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
