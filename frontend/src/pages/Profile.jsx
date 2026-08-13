import React from 'react'
import {
  User,
  Mail,
  ShieldCheck,
  CalendarDays,
  BadgeCheck,
  LockKeyhole,
} from 'lucide-react'

import { useAuth } from '../contexts/AuthContext'

export default function Profile() {
  const { user } = useAuth()

  // Not signed in
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">

        <div className="
          w-full
          max-w-md
          rounded-2xl
          border
          border-slate-200
          bg-white
          p-8
          text-center
          shadow-sm
        ">

          <div className="
            mx-auto
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            bg-slate-100
          ">
            <User className="h-7 w-7 text-slate-400" />
          </div>

          <h2 className="
            mt-5
            text-xl
            font-bold
            text-slate-900
          ">
            You're not signed in
          </h2>

          <p className="
            mt-2
            text-sm
            leading-relaxed
            text-slate-500
          ">
            Please sign in to view your profile and account information.
          </p>

        </div>

      </div>
    )
  }

  // Get first letter for avatar
  const avatarLetter =
    user.username?.charAt(0)?.toUpperCase() || 'U'

  // Format joined date
  const formattedDate = user.date_joined
    ? new Date(user.date_joined).toLocaleDateString(
        'en-IN',
        {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        }
      )
    : 'Not available'

  // Format role
  const formattedRole =
    user.role
      ?.replaceAll('_', ' ')
      ?.toLowerCase()
      ?.replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      ) || 'User'

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =========================================
          HEADER / PROFILE HERO
      ========================================== */}

      <div className="
        bg-gradient-to-br
        from-emerald-600
        via-green-600
        to-teal-700
      ">

        <div className="
          mx-auto
          max-w-5xl
          px-4
          pb-28
          pt-10
          sm:px-6
          lg:px-8
        ">

          <div className="flex items-center gap-4 text-white">

            <div className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-xl
              bg-white/15
              text-lg
              font-bold
              backdrop-blur-sm
            ">
              G
            </div>

            <div>

              <h1 className="text-lg font-bold">
                Ganga Medicals
              </h1>

              <p className="text-sm text-green-100">
                Pharmacy Management System
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* =========================================
          MAIN CONTENT
      ========================================== */}

      <main className="
        mx-auto
        -mt-20
        max-w-5xl
        px-4
        pb-12
        sm:px-6
        lg:px-8
      ">

        {/* Profile Header Card */}

        <div className="
          overflow-hidden
          rounded-2xl
          border
          border-slate-200
          bg-white
          shadow-lg
        ">

          <div className="p-6 sm:p-8">

            <div className="
              flex
              flex-col
              gap-6
              sm:flex-row
              sm:items-center
              sm:justify-between
            ">

              {/* Avatar + Name */}

              <div className="flex items-center gap-5">

                <div className="
                  relative
                  flex
                  h-20
                  w-20
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-emerald-500
                  to-teal-600
                  text-2xl
                  font-bold
                  text-white
                  shadow-lg
                  shadow-emerald-600/20
                ">

                  {avatarLetter}

                  <div className="
                    absolute
                    -bottom-1
                    -right-1
                    flex
                    h-7
                    w-7
                    items-center
                    justify-center
                    rounded-full
                    border-4
                    border-white
                    bg-emerald-500
                  ">

                    <BadgeCheck className="h-3.5 w-3.5 text-white" />

                  </div>

                </div>


                <div>

                  <h2 className="
                    text-2xl
                    font-bold
                    text-slate-900
                  ">
                    {user.username}
                  </h2>

                  <p className="
                    mt-1
                    text-sm
                    text-slate-500
                  ">
                    {user.email}
                  </p>

                  <div className="mt-3">

                    <span className="
                      inline-flex
                      items-center
                      gap-1.5
                      rounded-full
                      bg-emerald-50
                      px-3
                      py-1.5
                      text-xs
                      font-semibold
                      text-emerald-700
                    ">

                      <ShieldCheck className="h-3.5 w-3.5" />

                      {formattedRole}

                    </span>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* =========================================
            INFORMATION GRID
        ========================================== */}

        <div className="
          mt-6
          grid
          gap-6
          lg:grid-cols-[1fr_320px]
        ">

          {/* Account Information */}

          <section className="
            rounded-2xl
            border
            border-slate-200
            bg-white
            shadow-sm
          ">

            <div className="
              border-b
              border-slate-100
              px-6
              py-5
            ">

              <div className="flex items-center gap-3">

                <div className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  bg-emerald-50
                ">

                  <User className="h-5 w-5 text-emerald-600" />

                </div>

                <div>

                  <h3 className="
                    font-bold
                    text-slate-900
                  ">
                    Account Information
                  </h3>

                  <p className="
                    mt-0.5
                    text-xs
                    text-slate-500
                  ">
                    Your account details
                  </p>

                </div>

              </div>

            </div>


            <div className="
              grid
              gap-0
              sm:grid-cols-2
            ">

              {/* Username */}

              <div className="
                border-b
                border-slate-100
                p-6
                sm:border-r
              ">

                <div className="flex items-start gap-3">

                  <div className="
                    mt-0.5
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-slate-100
                  ">

                    <User className="h-4 w-4 text-slate-500" />

                  </div>

                  <div className="min-w-0">

                    <p className="
                      text-xs
                      font-medium
                      uppercase
                      tracking-wide
                      text-slate-400
                    ">
                      Username
                    </p>

                    <p className="
                      mt-1
                      break-words
                      text-sm
                      font-semibold
                      text-slate-900
                    ">
                      {user.username}
                    </p>

                  </div>

                </div>

              </div>


              {/* Email */}

              <div className="
                border-b
                border-slate-100
                p-6
              ">

                <div className="flex items-start gap-3">

                  <div className="
                    mt-0.5
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-slate-100
                  ">

                    <Mail className="h-4 w-4 text-slate-500" />

                  </div>

                  <div className="min-w-0">

                    <p className="
                      text-xs
                      font-medium
                      uppercase
                      tracking-wide
                      text-slate-400
                    ">
                      Email Address
                    </p>

                    <p className="
                      mt-1
                      break-all
                      text-sm
                      font-semibold
                      text-slate-900
                    ">
                      {user.email || 'Not provided'}
                    </p>

                  </div>

                </div>

              </div>


              {/* Role */}

              <div className="
                border-b
                border-slate-100
                p-6
                sm:border-r
                sm:border-b-0
              ">

                <div className="flex items-start gap-3">

                  <div className="
                    mt-0.5
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-slate-100
                  ">

                    <ShieldCheck className="h-4 w-4 text-slate-500" />

                  </div>

                  <div>

                    <p className="
                      text-xs
                      font-medium
                      uppercase
                      tracking-wide
                      text-slate-400
                    ">
                      Account Role
                    </p>

                    <p className="
                      mt-1
                      text-sm
                      font-semibold
                      text-slate-900
                    ">
                      {formattedRole}
                    </p>

                  </div>

                </div>

              </div>


              {/* Joined */}

              <div className="p-6">

                <div className="flex items-start gap-3">

                  <div className="
                    mt-0.5
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-slate-100
                  ">

                    <CalendarDays className="h-4 w-4 text-slate-500" />

                  </div>

                  <div>

                    <p className="
                      text-xs
                      font-medium
                      uppercase
                      tracking-wide
                      text-slate-400
                    ">
                      Member Since
                    </p>

                    <p className="
                      mt-1
                      text-sm
                      font-semibold
                      text-slate-900
                    ">
                      {formattedDate}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </section>


          {/* =========================================
              SECURITY CARD
          ========================================== */}

          <aside>

            <div className="
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
            ">

              <div className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-emerald-50
              ">

                <LockKeyhole
                  className="h-5 w-5 text-emerald-600"
                />

              </div>

              <h3 className="
                mt-4
                font-bold
                text-slate-900
              ">
                Account Security
              </h3>

              <p className="
                mt-2
                text-sm
                leading-relaxed
                text-slate-500
              ">
                Your account is protected using secure JWT
                authentication.
              </p>


              <div className="
                mt-5
                rounded-xl
                bg-emerald-50
                p-4
              ">

                <div className="
                  flex
                  items-center
                  gap-2
                ">

                  <div className="
                    h-2
                    w-2
                    rounded-full
                    bg-emerald-500
                  " />

                  <span className="
                    text-xs
                    font-semibold
                    text-emerald-700
                  ">
                    Authentication Active
                  </span>

                </div>

                <p className="
                  mt-2
                  text-xs
                  leading-relaxed
                  text-emerald-700/70
                ">
                  Your session is authenticated and protected.
                </p>

              </div>

            </div>


            {/* Pharmacy branding */}

            <div className="
              mt-6
              rounded-2xl
              bg-gradient-to-br
              from-emerald-600
              to-teal-700
              p-6
              text-white
              shadow-lg
              shadow-emerald-600/10
            ">

              <div className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                bg-white/15
              ">

                <span className="font-bold">
                  G
                </span>

              </div>

              <h3 className="
                mt-5
                font-bold
              ">
                Ganga Medicals
              </h3>

              <p className="
                mt-2
                text-sm
                leading-relaxed
                text-green-50/80
              ">
                Retail | Human & Veterinary Medicines
              </p>

            </div>

          </aside>

        </div>

      </main>

    </div>
  )
}