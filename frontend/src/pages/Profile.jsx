import React from 'react'
import { Link } from 'react-router-dom'
import { UserRound } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Profile() {
  const { user } = useAuth()
  const account = [
    ['Username', user?.username],
    ['Email', user?.email],
    ['Role', user?.role?.replaceAll('_', ' ').toLowerCase()],
    ['Member since', user?.date_joined && new Date(user.date_joined).toLocaleDateString('en-IN', { dateStyle: 'long' })],
  ]

  return (
    <div className="site-container flow-page">
      <h1 className="flow-title">My account</h1>
      {user ? (
        <div className="flow-grid">
          <section className="surface-card" aria-labelledby="account-details">
            <h2 id="account-details">Account details</h2>
            <dl>
              {account.map(([label, value]) => (
                <div className="flow-line border-b border-slate-100 last:border-0" key={label}>
                  <dt className="text-slate-600">{label}</dt>
                  <dd className="break-all text-right font-semibold">{value || '—'}</dd>
                </div>
              ))}
            </dl>
          </section>
          <aside className="surface-card flow-summary">
            <UserRound className="mb-3 text-emerald-600" size={24} aria-hidden="true" />
            <h2>Account security</h2>
            <Link className="button-secondary" to="/forgot-password">Reset password</Link>
          </aside>
        </div>
      ) : (
        <div className="store-empty"><Link className="button-primary" to="/login">Sign in</Link></div>
      )}
    </div>
  )
}
