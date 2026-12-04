import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Cross, LayoutDashboard, LogOut, ShoppingBag, UserRound } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'

export default function Header() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth()
  const { items } = useCart()
  const count = items.reduce((total, item) => total + item.qty, 0)

  return (
    <header className="site-header">
      <div className="site-container site-header-inner">
        <Link to="/products" className="site-brand">
          <span className="site-brand-mark"><Cross size={22} aria-hidden="true" /></span>
          <span>Ganga <strong>Medicals</strong></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <NavLink className="site-nav-link" to="/products">Catalog</NavLink>
          {isAdmin && (
            <NavLink className="site-nav-link" to="/admin">
              <LayoutDashboard size={17} aria-hidden="true" /> <span>Admin</span>
            </NavLink>
          )}
        </nav>
        <div className="site-header-actions">
          <NavLink className="icon-button site-cart" to="/cart" aria-label={`Cart, ${count} items`}>
            <ShoppingBag size={20} aria-hidden="true" />
            {count > 0 && <span className="cart-count">{count}</span>}
          </NavLink>
          {isAuthenticated ? (
            <>
              <NavLink className="icon-button" to="/profile" aria-label={`Account for ${user?.username || 'user'}`}>
                <UserRound size={20} aria-hidden="true" />
              </NavLink>
              <button className="icon-button" type="button" onClick={logout} aria-label="Sign out">
                <LogOut size={19} aria-hidden="true" />
              </button>
            </>
          ) : (
            <Link className="button-primary header-sign-in" to="/login">Sign in</Link>
          )}
        </div>
      </div>
    </header>
  )
}
