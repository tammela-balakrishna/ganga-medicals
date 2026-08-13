import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  Eye,
  EyeOff,
  Lock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react'

import api from '../../services/api'


export default function ResetPassword() {
  const { uid, token } = useParams()
  const navigate = useNavigate()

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

    if (!uid || !token) {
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
      await api.post(
        'auth/users/reset_password_confirm/',
        {
          uid,
          token,
          new_password: password,
        }
      )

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
    <div className="
      min-h-screen
      bg-slate-950
      flex
      items-center
      justify-center
      p-4
      sm:p-6
    ">

      {/* Background */}

      <div className="
        fixed
        inset-0
        overflow-hidden
        pointer-events-none
      ">
        <div className="
          absolute
          -top-40
          -right-40
          h-96
          w-96
          rounded-full
          bg-emerald-500/20
          blur-3xl"
        />

        <div className="
          absolute
          -bottom-40
          -left-40
          h-96
          w-96
          rounded-full
          bg-blue-500/20
          blur-3xl "
        />
      </div>


      {/* Card */}

      <div className="
        relative
        w-full
        max-w-lg
        rounded-3xl
        bg-white
        p-6
        shadow-2xl
        sm:p-10
      ">

        {/* Logo */}

        <div className="
          mb-8
          flex
          items-center
          gap-3
        ">
          <div className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            bg-emerald-600
            text-xl
            font-bold
            text-white
          ">
            G
          </div>

          <div>
            <h1 className="
              font-bold
              text-slate-900
            ">
              Ganga Medicals
            </h1>

            <p className="
              text-xs
              text-slate-500
            ">
              Pharmacy Management System
            </p>
          </div>
        </div>


        {!success ? (

          <>
            {/* Heading */}

            <div className="mb-8">

              <div className="
                mb-4
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-emerald-50
                text-emerald-600
              ">
                <Lock className="h-6 w-6" />
              </div>

              <p className="
                mb-2
                text-sm
                font-semibold
                tracking-wide
                text-emerald-600
              ">
                PASSWORD RESET
              </p>

              <h2 className="
                text-3xl
                font-bold
                tracking-tight
                text-slate-900
              ">
                Create a new password
              </h2>

              <p className="
                mt-2
                text-sm
                leading-relaxed
                text-slate-500
              ">
                Choose a strong password for your
                Ganga Medicals account.
              </p>

            </div>


            {/* Error */}

            {error && (
              <div
                role="alert"
                className="
                  mb-5
                  rounded-xl
                  border
                  border-red-200
                  bg-red-50
                  px-4
                  py-3
                  text-sm
                  leading-relaxed
                  text-red-700
                "
              >
                {error}
              </div>
            )}


            {/* Form */}

            <form
              onSubmit={submit}
              className="space-y-5"
            >

              {/* New password */}

              <div>

                <label
                  htmlFor="password"
                  className="
                    mb-2
                    block
                    text-sm
                    font-semibold
                    text-slate-700
                  "
                >
                  New Password
                </label>

                <div className="relative">

                  <Lock className="
                    absolute
                    left-4
                    top-1/2
                    h-5
                    w-5
                    -translate-y-1/2
                    text-slate-400
                  " />

                  <input
                    id="password"
                    type={
                      showPassword
                        ? 'text'
                        : 'password'
                    }
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    placeholder="Enter new password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    disabled={loading}
                    className="
                      w-full
                      rounded-xl
                      border
                      border-slate-200
                      bg-slate-50
                      py-3.5
                      pl-12
                      pr-12
                      text-sm
                      text-slate-900
                      outline-none
                      transition
                      placeholder:text-slate-400
                      focus:border-emerald-500
                      focus:bg-white
                      focus:ring-4
                      focus:ring-emerald-500/10
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                    "
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (value) => !value
                      )
                    }
                    disabled={loading}
                    aria-label={
                      showPassword
                        ? 'Hide password'
                        : 'Show password'
                    }
                    className="
                      absolute
                      right-4
                      top-1/2
                      -translate-y-1/2
                      text-slate-400
                      transition
                      hover:text-slate-700
                    "
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>

                </div>

                <p className="
                  mt-2
                  text-xs
                  text-slate-400
                ">
                  Use at least 8 characters.
                </p>

              </div>


              {/* Confirm password */}

              <div>

                <label
                  htmlFor="confirmPassword"
                  className="
                    mb-2
                    block
                    text-sm
                    font-semibold
                    text-slate-700
                  "
                >
                  Confirm Password
                </label>

                <div className="relative">

                  <Lock className="
                    absolute
                    left-4
                    top-1/2
                    h-5
                    w-5
                    -translate-y-1/2
                    text-slate-400
                  " />

                  <input
                    id="confirmPassword"
                    type={
                      showConfirmPassword
                        ? 'text'
                        : 'password'
                    }
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(
                        e.target.value
                      )
                    }
                    placeholder="Confirm your password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    disabled={loading}
                    className="
                      w-full
                      rounded-xl
                      border
                      border-slate-200
                      bg-slate-50
                      py-3.5
                      pl-12
                      pr-12
                      text-sm
                      text-slate-900
                      outline-none
                      transition
                      placeholder:text-slate-400
                      focus:border-emerald-500
                      focus:bg-white
                      focus:ring-4
                      focus:ring-emerald-500/10
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                    "
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        (value) => !value
                      )
                    }
                    disabled={loading}
                    aria-label={
                      showConfirmPassword
                        ? 'Hide password'
                        : 'Show password'
                    }
                    className="
                      absolute
                      right-4
                      top-1/2
                      -translate-y-1/2
                      text-slate-400
                      transition
                      hover:text-slate-700
                    "
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>

                </div>

              </div>


              {/* Submit */}

              <button
                type="submit"
                disabled={
                  loading ||
                  !password ||
                  !confirmPassword
                }
                className="
                  group
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-emerald-600
                  px-5
                  py-3.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-emerald-600/20
                  transition
                  hover:bg-emerald-700
                  focus:outline-none
                  focus:ring-4
                  focus:ring-emerald-500/20
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >

                {loading ? (
                  <>
                    <span className="
                      h-5
                      w-5
                      animate-spin
                      rounded-full
                      border-2
                      border-white/30
                      border-t-white"
                    />

                    Resetting password...
                  </>
                ) : (
                  <>
                    Reset Password

                    <ArrowRight className="
                      h-4
                      w-4
                      transition-transform
                      group-hover:translate-x-1
                    " />
                  </>
                )}

              </button>

            </form>


            {/* Back */}

            <div className="
              mt-7
              text-center
            ">
              <Link
                to="/login"
                className="
                  text-sm
                  font-semibold
                  text-emerald-600
                  transition
                  hover:text-emerald-700
                "
              >
                Back to Sign In
              </Link>
            </div>

          </>

        ) : (

          /* Success */

          <div className="
            py-6
            text-center
          ">

            <div className="
              mx-auto
              mb-6
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-emerald-50
              text-emerald-600
            ">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <h2 className="
              text-2xl
              font-bold
              text-slate-900
            ">
              Password reset successful
            </h2>

            <p className="
              mx-auto
              mt-3
              max-w-sm
              text-sm
              leading-relaxed
              text-slate-500
            ">
              Your password has been changed
              successfully. You can now sign in
              with your new password.
            </p>

            <Link
              to="/login"
              className="
                mt-6
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-emerald-600
                px-6
                py-3
                text-sm
                font-semibold
                text-white
                transition
                hover:bg-emerald-700
              "
            >
              Continue to Sign In

              <ArrowRight className="h-4 w-4" />
            </Link>

          </div>
        )}


        {/* Security */}

        <div className="
          mt-8
          flex
          items-center
          justify-center
          gap-2
          text-center
          text-xs
          text-slate-400
        ">
          <ShieldCheck className="h-4 w-4" />

          Secure password recovery

        </div>

      </div>
    </div>
  )
}