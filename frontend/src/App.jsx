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
import Inventory from './pages/admin/Inventory'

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

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">

      <Header />

      <main className="p-4">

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
            path="/reset-password/:uid/:token"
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

      </main>

    </div>
  )
}