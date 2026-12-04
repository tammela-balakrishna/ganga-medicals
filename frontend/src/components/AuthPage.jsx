import React from 'react'
import { Cross, Eye, EyeOff } from 'lucide-react'

export function AuthPage({ title, children }) {
  return (
    <div className="auth-shell">
      <div className="auth-brand-panel">
        <Cross size={32} aria-hidden="true" />
        <strong>Ganga Medicals</strong>
      </div>
      <div className="auth-form-panel">
        <h1 className="flow-title">{title}</h1>
        {children}
      </div>
    </div>
  )
}

export function PasswordField({ label, visible, onToggle, ...input }) {
  return (
    <label className="store-field">
      {label}
      <span className="password-field">
        <input {...input} type={visible ? 'text' : 'password'} />
        <button className="icon-button" type="button" onClick={onToggle} aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}>
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </span>
    </label>
  )
}
