import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'

import api from '../../services/api'
import { useAuth } from '../../contexts/AuthContext'


export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()
  const auth = useAuth()


  /*
   * Registration
   */
  const submit = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      /*
       * Create Django user
       */
      await api.post('auth/users/', {
        username,
        email,
        password,
      })


      /*
       * Automatically login after
       * successful registration
       */
      await auth.login(
        username,
        password
      )


      /*
       * Normal users go to products
       */
      navigate('/products', {
        replace: true,
      })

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
    <div className="
      min-h-screen
      bg-slate-950
      flex
      items-center
      justify-center
      p-4
      sm:p-6
    ">


      {/* =========================================
          BACKGROUND DECORATION
      ========================================== */}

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
          blur-3xl
        " />

        <div className="
          absolute
          -bottom-40
          -left-40
          h-96
          w-96
          rounded-full
          bg-blue-500/20
          blur-3xl
        " />

      </div>


      {/* =========================================
          MAIN CARD
      ========================================== */}

      <div className="
        relative
        w-full
        max-w-5xl
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-2xl
      ">

        <div className="
          grid
          min-h-[650px]
          md:grid-cols-2
        ">


          {/* =====================================
              LEFT BRANDING PANEL
          ====================================== */}

          <div className="
            relative
            hidden
            overflow-hidden
            bg-gradient-to-br
            from-emerald-600
            via-green-600
            to-teal-700
            p-10
            text-white
            md:flex
          ">


            {/* Decorative circles */}

            <div className="
              absolute
              inset-0
              opacity-10
            ">

              <div className="
                absolute
                -right-20
                -top-20
                h-72
                w-72
                rounded-full
                border-[40px]
                border-white
              " />

              <div className="
                absolute
                -bottom-20
                -left-20
                h-72
                w-72
                rounded-full
                border-[40px]
                border-white
              " />

            </div>


            <div className="
              relative
              z-10
              flex
              w-full
              flex-col
              justify-between
            ">


              {/* Brand */}

              <div>

                <div className="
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
                    border
                    border-white/20
                    bg-white/15
                    text-xl
                    font-bold
                    backdrop-blur-sm
                  ">
                    G
                  </div>

                  <div>

                    <h1 className="
                      text-xl
                      font-bold
                    ">
                      Ganga Medicals
                    </h1>

                    <p className="
                      text-xs
                      text-green-100
                    ">
                      Pharmacy Management System
                    </p>

                  </div>

                </div>


                {/* Main branding content */}

                <div className="mt-24">

                  <div className="
                    mb-5
                    inline-flex
                    items-center
                    rounded-full
                    bg-white/10
                    px-4
                    py-2
                    text-sm
                    backdrop-blur-sm
                  ">

                    <ShieldCheck className="
                      mr-2
                      h-4
                      w-4
                    " />

                    Secure pharmacy platform

                  </div>


                  <h2 className="
                    max-w-md
                    text-4xl
                    font-bold
                    leading-tight
                  ">

                    Manage your pharmacy

                    <span className="
                      block
                      text-green-100
                    ">
                      smarter and faster.
                    </span>

                  </h2>


                  <p className="
                    mt-5
                    max-w-md
                    leading-relaxed
                    text-green-50/90
                  ">
                    Manage products, inventory, orders and
                    pharmacy operations from one secure platform.
                  </p>


                  {/* Feature list */}

                  <div className="
                    mt-8
                    space-y-3
                  ">

                    <Feature text="Secure authentication" />

                    <Feature text="Inventory management" />

                    <Feature text="Fast pharmacy operations" />

                  </div>

                </div>

              </div>


              {/* Footer */}

              <p className="
                text-sm
                text-green-100
              ">
                © 2026 Ganga Medicals
              </p>

            </div>

          </div>


          {/* =====================================
              REGISTER FORM
          ====================================== */}

          <div className="
            flex
            items-center
            justify-center
            px-6
            py-10
            sm:px-10
            lg:px-14
          ">

            <div className="
              w-full
              max-w-md
            ">


              {/* Mobile Logo */}

              <div className="
                mb-8
                flex
                items-center
                gap-3
                md:hidden
              ">

                <div className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-emerald-600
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


              {/* Heading */}

              <div className="mb-8">

                <p className="
                  mb-2
                  text-sm
                  font-semibold
                  tracking-wide
                  text-emerald-600
                ">
                  CREATE ACCOUNT
                </p>

                <h2 className="
                  text-3xl
                  font-bold
                  tracking-tight
                  text-slate-900
                ">
                  Get started
                </h2>

                <p className="
                  mt-2
                  text-sm
                  leading-relaxed
                  text-slate-500
                ">
                  Create your account to access the pharmacy
                  platform.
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


              {/* =====================================
                  FORM
              ====================================== */}

              <form
                onSubmit={submit}
                className="space-y-5"
              >


                {/* Username */}

                <div>

                  <label
                    htmlFor="username"
                    className="
                      mb-2
                      block
                      text-sm
                      font-semibold
                      text-slate-700
                    "
                  >
                    Username
                  </label>

                  <div className="relative">

                    <User className="
                      absolute
                      left-4
                      top-1/2
                      h-5
                      w-5
                      -translate-y-1/2
                      text-slate-400
                    " />

                    <input
                      id="username"
                      type="text"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) =>
                        setUsername(e.target.value)
                      }
                      required
                      autoComplete="username"
                      disabled={loading}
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


                {/* Email */}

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
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) =>
                        setEmail(e.target.value)
                      }
                      required
                      autoComplete="email"
                      disabled={loading}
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


                {/* Password */}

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
                    Password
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
                      placeholder="Create a strong password"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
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


                    {/* Password visibility */}

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          !showPassword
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
                        disabled:cursor-not-allowed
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


                {/* Submit */}

                <button
                  type="submit"
                  disabled={loading}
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
                    hover:shadow-emerald-600/30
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

                      Creating account...
                    </>

                  ) : (

                    <>
                      Create Account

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


              {/* Login */}

              <div className="
                mt-7
                text-center
                text-sm
                text-slate-500
              ">

                Already have an account?{' '}

                <Link
                  to="/login"
                  className="
                    font-semibold
                    text-emerald-600
                    transition
                    hover:text-emerald-700
                  "
                >
                  Sign in
                </Link>

              </div>


              {/* Security */}

              <div className="
                mt-8
                flex
                items-center
                justify-center
                gap-2
                text-xs
                text-slate-400
              ">

                <ShieldCheck className="h-4 w-4" />

                Your account is protected with secure authentication

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}


/*
 * Branding feature
 */

function Feature({ text }) {
  return (
    <div className="
      flex
      items-center
      gap-3
      text-sm
      text-green-50
    ">

      <div className="
        flex
        h-6
        w-6
        items-center
        justify-center
        rounded-full
        bg-white/15
      ">
        ✓
      </div>

      {text}

    </div>
  )
}