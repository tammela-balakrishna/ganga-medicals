import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Mail,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react'

import api from '../../services/api'


export default function ForgotPassword() {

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

      await api.post(
        'auth/users/reset_password/',
        {
          email: email.trim(),
        }
      )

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
          blur-3xl"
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

                <Mail className="h-6 w-6" />

              </div>

              <p className="
                mb-2
                text-sm
                font-semibold
                tracking-wide
                text-emerald-600
              ">
                PASSWORD RECOVERY
              </p>

              <h2 className="
                text-3xl
                font-bold
                tracking-tight
                text-slate-900
              ">
                Forgot your password?
              </h2>

              <p className="
                mt-2
                text-sm
                leading-relaxed
                text-slate-500
              ">
                Enter the email address associated with
                your account and we'll send you a
                password reset link.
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

              <div>

                <label
                  htmlFor="email"
                  className="
                    mb-2
                    block
                    text-sm
                    font-semibold
                    text-slate-700
                  "
                >
                  Email Address
                </label>

                <div className="relative">

                  <Mail className="
                    absolute
                    left-4
                    top-1/2
                    h-5
                    w-5
                    -translate-y-1/2
                    text-slate-400
                  " />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    disabled={loading}
                    autoFocus
                    className="
                      w-full
                      rounded-xl
                      border
                      border-slate-200
                      bg-slate-50
                      py-3.5
                      pl-12
                      pr-4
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

                </div>

              </div>


              {/* Submit */}

              <button
                type="submit"
                disabled={
                  loading ||
                  !email.trim()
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

                    Sending reset link...

                  </>

                ) : (

                  <>

                    Send Reset Link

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
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  font-semibold
                  text-slate-500
                  transition
                  hover:text-emerald-600
                "
              >

                <ArrowLeft className="h-4 w-4" />

                Back to Sign In

              </Link>

            </div>

          </>

        ) : (

          /* =========================================
             SUCCESS
          ========================================== */

          <div className="py-6 text-center">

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

              <CheckCircle2 className="
                h-8
                w-8
              " />

            </div>


            <h2 className="
              text-2xl
              font-bold
              text-slate-900
            ">
              Check your email
            </h2>


            <p className="
              mx-auto
              mt-3
              max-w-sm
              text-sm
              leading-relaxed
              text-slate-500
            ">
              If an account exists for{' '}
              <strong className="text-slate-700">
                {email}
              </strong>
              , a password reset link has been sent.
            </p>


            <div className="
              mt-6
              rounded-xl
              bg-slate-50
              px-4
              py-3
              text-xs
              leading-relaxed
              text-slate-500
            ">
              Check your inbox and spam folder.
              The reset link may expire after a
              limited amount of time.
            </div>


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

              Back to Sign In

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