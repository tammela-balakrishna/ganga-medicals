import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'

import AdminDashboard from './pages/admin/Dashboard'
import ProductsAdmin from './pages/admin/ProductsAdmin'
import ProductForm from './pages/admin/ProductForm'
import LowStock from './pages/admin/LowStock'
import ExpiringSoon from './pages/admin/ExpiringSoon'

import ProtectedRoute from './components/ProtectedRoute'
import Header from './components/Header'

import ProductsList from './pages/products/ProductsList'
import ProductDetail from './pages/products/ProductDetail'
import Profile from './pages/Profile'
import CartPage from './pages/Cart'
import Checkout from './pages/checkout/Checkout'
import Inventory from './pages/admin/Inventory'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="p-4">
        <Routes>

          {/* Public */}
          <Route path="/" element={<Navigate to="/products" replace />} />

          <Route path="/register" element={<Register />} />

          <Route path="/login" element={<Login />} />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password/:uid/:token"
            element={<ResetPassword />}
          />

          {/* Products */}
          <Route
            path="/products"
            element={<ProductsList />}
          />

          <Route
            path="/products/:id"
            element={<ProductDetail />}
          />

          {/* Protected user pages */}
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
            element={<CartPage />}
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          {/* ================= ADMIN ================= */}

          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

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
          <Route
  path="/admin/inventory"
  element={<Inventory />}
/>
          <Route
            path="/admin/products/low_stock"
            element={
              <ProtectedRoute adminOnly>
                <LowStock />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/products/expiring_soon"
            element={
              <ProtectedRoute adminOnly>
                <ExpiringSoon />
              </ProtectedRoute>
            }
          />

          {/* Other */}
          <Route
            path="/tailwind-test"
            element={<Navigate to="/products" replace />}
          />

          {/* 404 */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>
      </main>
    </div>
  )
}