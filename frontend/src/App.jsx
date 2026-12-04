import React from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'

import AdminDashboard from './pages/admin/Dashboard'
import ProductsAdmin from './pages/admin/ProductsAdmin'
import ProductForm from './pages/admin/ProductForm'
import LowStock from './pages/admin/LowStock'
import ExpiringSoon from './pages/admin/ExpiringSoon'
import Inventory from './pages/admin/Inventory'

import { useAuth } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Header from './components/Header'

import ProductsList from './pages/products/ProductsList'
import ProductDetail from './pages/products/ProductDetail'
import Profile from './pages/Profile'
import CartPage from './pages/Cart'
import Checkout from './pages/checkout/Checkout'

import Billing from "./pages/admin/Billing"
import NewBill from "./pages/admin/NewBill"
import BillDetails from "./pages/admin/BillDetails"
import SalesHistory from "./pages/admin/SalesHistory"

const adminLinks = [
  ['/admin', 'Overview'],
  ['/admin/products', 'Products'],
  ['/admin/inventory', 'Inventory'],
  ['/admin/products/low_stock', 'Low stock'],
  ['/admin/products/expiring_soon', 'Expiring soon'],
  ['/admin/billing', 'Billing'],
  ['/admin/billing/history', 'Sales history'],
]

export default function App() {
  const { pathname } = useLocation()
  const { isAdmin } = useAuth()
  const inAdmin = isAdmin && (pathname === '/admin' || pathname.startsWith('/admin/'))

  return (
    <div className="app-shell">
      <Header />
      <div className={inAdmin ? 'app-content admin-layout' : 'app-content'}>
        {inAdmin && (
          <aside className="admin-rail">
            <p>Store administration</p>
            <nav aria-label="Administration">
              {adminLinks.map(([to, name]) => (
                <NavLink key={to} to={to} end>{name}</NavLink>
              ))}
            </nav>
          </aside>
        )}
        <div className={inAdmin ? 'admin-content' : undefined}>
        <Routes>

          {/* =====================================================
              PUBLIC
          ===================================================== */}

          <Route
            path="/"
            element={<Navigate to="/products" replace />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password/:uid?/:token?"
            element={<ResetPassword />}
          />


          {/* =====================================================
              PRODUCTS
          ===================================================== */}

          <Route
            path="/products"
            element={<ProductsList />}
          />

          <Route
            path="/products/:id"
            element={<ProductDetail />}
          />


          {/* =====================================================
              PROTECTED USER PAGES
          ===================================================== */}

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />


          {/* =====================================================
              ADMIN DASHBOARD
          ===================================================== */}

          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
  path="/admin/billing"
  element={
    <ProtectedRoute adminOnly>
      <Billing />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/billing/new"
  element={
    <ProtectedRoute adminOnly>
      <NewBill />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/billing/:id"
  element={
    <ProtectedRoute adminOnly>
      <BillDetails />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/billing/history"
  element={
    <ProtectedRoute adminOnly>
      <SalesHistory />
    </ProtectedRoute>
  }
/>

          {/* =====================================================
              ADMIN PRODUCTS
          ===================================================== */}

          <Route
            path="/admin/products"
            element={
              <ProtectedRoute adminOnly>
                <ProductsAdmin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products/create"
            element={
              <ProtectedRoute adminOnly>
                <ProductForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products/:id/edit"
            element={
              <ProtectedRoute adminOnly>
                <ProductForm />
              </ProtectedRoute>
            }
          />


          {/* =====================================================
              ADMIN INVENTORY
          ===================================================== */}

          <Route
            path="/admin/inventory"
            element={
              <ProtectedRoute adminOnly>
                <Inventory />
              </ProtectedRoute>
            }
          />


          {/* =====================================================
              ADMIN LOW STOCK
          ===================================================== */}

          <Route
            path="/admin/products/low_stock"
            element={
              <ProtectedRoute adminOnly>
                <LowStock />
              </ProtectedRoute>
            }
          />


          {/* =====================================================
              ADMIN EXPIRING SOON
          ===================================================== */}

          <Route
            path="/admin/products/expiring_soon"
            element={
              <ProtectedRoute adminOnly>
                <ExpiringSoon />
              </ProtectedRoute>
            }
          />


          {/* =====================================================
              TAILWIND TEST
          ===================================================== */}

          <Route
            path="/tailwind-test"
            element={<Navigate to="/products" replace />}
          />


          {/* =====================================================
              404
          ===================================================== */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

        </div>
      </div>
      <footer className="site-footer">
        <div className="site-container">
          <strong>Ganga Medicals</strong>
          <Link className="text-button" to="/products">Browse catalog</Link>
        </div>
      </footer>

    </div>
  )
}