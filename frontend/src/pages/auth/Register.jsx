import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthPage, PasswordField } from '../../components/AuthPage'

import api from '../../services/api'
import { supabase } from '../../services/supabaseAuth'


export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()


  /*
   * Registration
   */
  const submit = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      if (supabase) {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: `${window.location.origin}/login` },
        })
        if (error) throw error
        navigate('/login', { replace: true, state: { checkEmail: true } })
        return
      }
      /*
       * Create Django user
       */
      await api.post('auth/users/', {
        username: username.trim(),
        email,
        password,
      })


      navigate('/login', { replace: true, state: { registeredUsername: username.trim() } })

    } catch (err) {
      console.error('Registration error:', err)

      const details =
        err?.response?.data ||
        err?.message ||
        'Something went wrong while creating your account.'


      /*
       * Django/Djoser validation errors
       *
       * Example:
       * {
       *   username: ['A user with that username already exists.'],
       *   password: ['This password is too short.']
       * }
       */
      if (typeof details === 'object') {
        const messages = Object.values(details)
          .flat()
          .map(String)

        setError(
          messages.length > 0
            ? messages.join(' ')
            : 'Registration failed.'
        )
      } else {
        setError(String(details))
      }

    } finally {
      setLoading(false)
    }
  }


  return (
    <AuthPage title="Create a customer account">
      <form className="flow-stack" onSubmit={submit}>
        {!supabase && <label className="store-field">
          Username
          <input required autoComplete="username" value={username} onChange={event => setUsername(event.target.value)} />
        </label>}
        <label className="store-field">
          Email address
          <input required type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} />
        </label>
        <PasswordField label="Password" required minLength={8} autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} visible={showPassword} onToggle={() => setShowPassword(value => !value)} />
        {error && <p className="action-error" role="alert">{error}</p>}
        <button className="button-primary" type="submit" disabled={loading}>{loading ? 'Creating account…' : 'Create account'}</button>
        <p className="text-sm text-slate-600">Already registered? <Link className="text-button" to="/login">Sign in</Link></p>
      </form>
    </AuthPage>
  )
}
