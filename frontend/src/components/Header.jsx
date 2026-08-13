import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Menu,
  X,
  ShoppingCart,
  User,
  ShieldCheck,
  LogOut,
  Home,
  Package,
  ChevronDown,
} from 'lucide-react'

import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const {
    isAuthenticated,
    isAdmin,
    user,
    logout,
  } = useAuth()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path
  }

  const avatarLetter =
    user?.username?.charAt(0)?.toUpperCase() || 'U'

  const closeMobileMenu = () => {
    setMobileOpen(false)
  }

  return (
    <header className="
      sticky
      top-0
      z-50
      border-b
      border-slate-200
      bg-white/95
      backdrop-blur-md
    ">

      {/* =========================================
          DESKTOP / MAIN HEADER
      ========================================== */}

      <div className="
        mx-auto
        max-w-7xl
        px-4
        sm:px-6
        lg:px-8
      ">

        <div className="
          flex
          h-16
          items-center
          justify-between
        ">

          {/* =====================================
              LOGO
          ====================================== */}

          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-3"
          >

            {/* Logo icon */}

            <div className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-gradient-to-br
              from-emerald-500
              to-teal-600
              text-white
              shadow-md
              shadow-emerald-600/20
            ">

              <span className="text-lg font-bold">
                G
              </span>

            </div>


            {/* Brand */}

            <div className="hidden sm:block">

              <div className="
                text-base
                font-bold
                tracking-tight
                text-slate-900
              ">
                Ganga Medicals
              </div>

              <div className="
                text-[10px]
                font-medium
                uppercase
                tracking-wider
                text-emerald-600
              ">
                Pharmacy
              </div>

            </div>

          </Link>


          {/* =====================================
              DESKTOP NAVIGATION
          ====================================== */}

          <nav className="
            hidden
            items-center
            gap-1
            md:flex
          ">

            <NavItem
              to="/"
              icon={<Home className="h-4 w-4" />}
              active={isActive('/')}
            >
              Home
            </NavItem>

            <NavItem
              to="/products"
              icon={<Package className="h-4 w-4" />}
              active={isActive('/products')}
            >
              Products
            </NavItem>

            <NavItem
              to="/cart"
              icon={<ShoppingCart className="h-4 w-4" />}
              active={isActive('/cart')}
            >
              Cart
            </NavItem>

            {isAuthenticated && (

              <NavItem
                to="/profile"
                icon={<User className="h-4 w-4" />}
                active={isActive('/profile')}
              >
                Profile
              </NavItem>

            )}

            {isAdmin && (

              <NavItem
                to="/admin"
                icon={<ShieldCheck className="h-4 w-4" />}
                active={isActive('/admin')}
              >
                Admin
              </NavItem>

            )}

          </nav>


          {/* =====================================
              RIGHT SIDE
          ====================================== */}

          <div className="
            flex
            items-center
            gap-2
          ">

            {/* Cart shortcut */}

            <Link
              to="/cart"
              className="
                relative
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                text-slate-500
                transition
                hover:bg-emerald-50
                hover:text-emerald-600
              "
              aria-label="Shopping cart"
            >

              <ShoppingCart className="h-5 w-5" />

            </Link>


            {isAuthenticated ? (

              /* =================================
                 AUTHENTICATED USER
              ================================== */

              <div className="relative">

                <button
                  type="button"
                  onClick={() =>
                    setProfileOpen(!profileOpen)
                  }
                  className="
                    flex
                    items-center
                    gap-2
                    rounded-xl
                    p-1.5
                    transition
                    hover:bg-slate-100
                  "
                >

                  {/* Avatar */}

                  <div className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-lg
                    bg-gradient-to-br
                    from-emerald-500
                    to-teal-600
                    text-sm
                    font-bold
                    text-white
                  ">
                    {avatarLetter}
                  </div>


                  {/* Username */}

                  <div className="
                    hidden
                    text-left
                    lg:block
                  ">

                    <p className="
                      max-w-[120px]
                      truncate
                      text-xs
                      font-semibold
                      text-slate-800
                    ">
                      {user?.username || 'Account'}
                    </p>

                    {user?.role && (

                      <p className="
                        text-[10px]
                        font-medium
                        uppercase
                        tracking-wide
                        text-emerald-600
                      ">
                        {user.role}
                      </p>

                    )}

                  </div>


                  <ChevronDown
                    className="
                      hidden
                      h-4
                      w-4
                      text-slate-400
                      lg:block
                    "
                  />

                </button>


                {/* User dropdown */}

                {profileOpen && (

                  <>

                    {/* Click outside overlay */}

                    <button
                      type="button"
                      aria-label="Close menu"
                      className="
                        fixed
                        inset-0
                        z-40
                        cursor-default
                      "
                      onClick={() =>
                        setProfileOpen(false)
                      }
                    />

                    <div className="
                      absolute
                      right-0
                      top-12
                      z-50
                      w-64
                      overflow-hidden
                      rounded-2xl
                      border
                      border-slate-200
                      bg-white
                      shadow-xl
                    ">

                      {/* User info */}

                      <div className="
                        border-b
                        border-slate-100
                        bg-slate-50
                        p-4
                      ">

                        <div className="
                          flex
                          items-center
                          gap-3
                        ">

                          <div className="
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center
                            rounded-xl
                            bg-emerald-600
                            text-sm
                            font-bold
                            text-white
                          ">
                            {avatarLetter}
                          </div>

                          <div className="min-w-0">

                            <p className="
                              truncate
                              text-sm
                              font-semibold
                              text-slate-900
                            ">
                              {user?.username || 'Account'}
                            </p>

                            <p className="
                              truncate
                              text-xs
                              text-slate-500
                            ">
                              {user?.email || ''}
                            </p>

                          </div>

                        </div>

                      </div>


                      {/* Dropdown links */}

                      <div className="p-2">

                        <DropdownLink
                          to="/profile"
                          icon={<User className="h-4 w-4" />}
                          onClick={() =>
                            setProfileOpen(false)
                          }
                        >
                          My Profile
                        </DropdownLink>


                        {isAdmin && (

                          <DropdownLink
                            to="/admin"
                            icon={
                              <ShieldCheck className="h-4 w-4" />
                            }
                            onClick={() =>
                              setProfileOpen(false)
                            }
                          >
                            Admin Dashboard
                          </DropdownLink>

                        )}

                      </div>


                      {/* Logout */}

                      <div className="
                        border-t
                        border-slate-100
                        p-2
                      ">

                        <button
                          type="button"
                          onClick={() => {
                            setProfileOpen(false)
                            logout()
                          }}
                          className="
                            flex
                            w-full
                            items-center
                            gap-3
                            rounded-xl
                            px-3
                            py-2.5
                            text-sm
                            font-medium
                            text-red-600
                            transition
                            hover:bg-red-50
                          "
                        >

                          <LogOut className="h-4 w-4" />

                          Logout

                        </button>

                      </div>

                    </div>

                  </>

                )}

              </div>

            ) : (

              /* =================================
                 GUEST USER
              ================================== */

              <div className="
                hidden
                items-center
                gap-2
                sm:flex
              ">

                <Link
                  to="/login"
                  className="
                    rounded-xl
                    px-4
                    py-2.5
                    text-sm
                    font-semibold
                    text-slate-600
                    transition
                    hover:bg-slate-100
                    hover:text-slate-900
                  "
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="
                    rounded-xl
                    bg-emerald-600
                    px-4
                    py-2.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-md
                    shadow-emerald-600/20
                    transition
                    hover:bg-emerald-700
                  "
                >
                  Register
                </Link>

              </div>

            )}


            {/* Mobile menu button */}

            <button
              type="button"
              onClick={() =>
                setMobileOpen(!mobileOpen)
              }
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                text-slate-600
                transition
                hover:bg-slate-100
                md:hidden
              "
              aria-label={
                mobileOpen
                  ? 'Close navigation'
                  : 'Open navigation'
              }
            >

              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}

            </button>

          </div>

        </div>


        {/* =====================================
            MOBILE NAVIGATION
        ====================================== */}

        {mobileOpen && (

          <div className="
            border-t
            border-slate-100
            py-3
            md:hidden
          ">

            <div className="space-y-1">

              <MobileNavItem
                to="/"
                icon={<Home className="h-5 w-5" />}
                active={isActive('/')}
                onClick={closeMobileMenu}
              >
                Home
              </MobileNavItem>

              <MobileNavItem
                to="/products"
                icon={<Package className="h-5 w-5" />}
                active={isActive('/products')}
                onClick={closeMobileMenu}
              >
                Products
              </MobileNavItem>

              <MobileNavItem
                to="/cart"
                icon={<ShoppingCart className="h-5 w-5" />}
                active={isActive('/cart')}
                onClick={closeMobileMenu}
              >
                Cart
              </MobileNavItem>

              {isAuthenticated && (

                <MobileNavItem
                  to="/profile"
                  icon={<User className="h-5 w-5" />}
                  active={isActive('/profile')}
                  onClick={closeMobileMenu}
                >
                  Profile
                </MobileNavItem>

              )}

              {isAdmin && (

                <MobileNavItem
                  to="/admin"
                  icon={<ShieldCheck className="h-5 w-5" />}
                  active={isActive('/admin')}
                  onClick={closeMobileMenu}
                >
                  Admin Dashboard
                </MobileNavItem>

              )}

            </div>


            {/* Mobile auth actions */}

            {!isAuthenticated ? (

              <div className="
                mt-3
                grid
                grid-cols-2
                gap-2
                border-t
                border-slate-100
                pt-3
              ">

                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="
                    flex
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-slate-200
                    px-4
                    py-3
                    text-sm
                    font-semibold
                    text-slate-700
                  "
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="
                    flex
                    items-center
                    justify-center
                    rounded-xl
                    bg-emerald-600
                    px-4
                    py-3
                    text-sm
                    font-semibold
                    text-white
                  "
                >
                  Register
                </Link>

              </div>

            ) : (

              <button
                type="button"
                onClick={() => {
                  closeMobileMenu()
                  logout()
                }}
                className="
                  mt-3
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  border
                  border-red-100
                  bg-red-50
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-red-600
                "
              >

                <LogOut className="h-5 w-5" />

                Logout

              </button>

            )}

          </div>

        )}

      </div>

    </header>
  )
}


/* =========================================
   DESKTOP NAV ITEM
========================================= */

function NavItem({
  to,
  icon,
  active,
  children,
}) {
  return (
    <Link
      to={to}
      className={`
        flex
        items-center
        gap-2
        rounded-xl
        px-3.5
        py-2.5
        text-sm
        font-medium
        transition

        ${
          active
            ? 'bg-emerald-50 text-emerald-700'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }
      `}
    >

      {icon}

      {children}

    </Link>
  )
}


/* =========================================
   MOBILE NAV ITEM
========================================= */

function MobileNavItem({
  to,
  icon,
  active,
  onClick,
  children,
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`
        flex
        items-center
        gap-3
        rounded-xl
        px-4
        py-3
        text-sm
        font-semibold
        transition

        ${
          active
            ? 'bg-emerald-50 text-emerald-700'
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
        }
      `}
    >

      {icon}

      {children}

    </Link>
  )
}


/* =========================================
   DROPDOWN LINK
========================================= */

function DropdownLink({
  to,
  icon,
  onClick,
  children,
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="
        flex
        items-center
        gap-3
        rounded-xl
        px-3
        py-2.5
        text-sm
        font-medium
        text-slate-600
        transition
        hover:bg-slate-50
        hover:text-slate-900
      "
    >

      {icon}

      {children}

    </Link>
  )
}