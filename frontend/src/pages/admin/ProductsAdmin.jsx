import React, { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { deleteProduct, fetchProducts } from '../../services/api'

export default function ProductsAdmin() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  async function load() {
    setLoading(true)

    try {
      const res = await fetchProducts()

      setProducts(
        Array.isArray(res.data)
          ? res.data
          : (res.data?.results || [])
      )
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return

    try {
      await deleteProduct(id)
      load()
    } catch (e) {
      console.error(e)
      alert('Delete failed')
    }
  }

  const filteredProducts = useMemo(() => {
    const query = search.toLowerCase().trim()

    if (!query) return products

    return products.filter((product) =>
      product.name?.toLowerCase().includes(query)
    )
  }, [products, search])

  const totalProducts = products.length

  const lowStockCount = products.filter(
    (product) => Number(product.stock) <= 10
  ).length

  const outOfStockCount = products.filter(
    (product) => Number(product.stock) <= 0
  ).length

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between mb-8">

          <div>
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
              <Link
                to="/admin"
                className="hover:text-slate-900 transition"
              >
                Admin
              </Link>

              <span>/</span>

              <span className="text-slate-700">
                Products
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Products
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your medical store inventory and product details.
            </p>
          </div>

          <Link
            to="/admin/products/create"
            className="
              inline-flex items-center justify-center gap-2
              rounded-xl bg-slate-900
              px-5 py-3
              text-sm font-semibold text-white
              shadow-sm
              hover:bg-slate-800
              transition
            "
          >
            <span className="text-lg leading-none">+</span>
            Add Product
          </Link>

        </div>


        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

          {/* Total */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-500">
                  Total Products
                </p>

                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {totalProducts}
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"
                  />
                </svg>
              </div>

            </div>
          </div>


          {/* Low stock */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-500">
                  Low Stock
                </p>

                <p className="text-2xl font-bold text-amber-600 mt-1">
                  {lowStockCount}
                </p>
              </div>

              <Link
                to="/admin/products/low_stock"
                className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 hover:bg-amber-100 transition"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 9v4m0 4h.01M10.29 3.86l-7.36 12.75A2 2 0 004.66 20h14.68a2 2 0 001.73-3.39L13.71 3.86a2 2 0 00-3.42 0z"
                  />
                </svg>
              </Link>

            </div>
          </div>


          {/* Out of stock */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-500">
                  Out of Stock
                </p>

                <p className="text-2xl font-bold text-red-600 mt-1">
                  {outOfStockCount}
                </p>
              </div>

              <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>

            </div>
          </div>

        </div>


        {/* Main Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          {/* Toolbar */}
          <div className="p-4 sm:p-5 border-b border-slate-200">

            <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">

              {/* Search */}
              <div className="relative w-full md:max-w-md">

                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="
                    w-full
                    rounded-xl
                    border border-slate-200
                    bg-slate-50
                    py-3 pl-10 pr-4
                    text-sm text-slate-900
                    outline-none
                    focus:border-slate-400
                    focus:bg-white
                    transition
                  "
                />

              </div>


              {/* Quick links */}
              <div className="flex items-center gap-2">

                <Link
                  to="/admin/products/low_stock"
                  className="
                    rounded-lg
                    border border-amber-200
                    bg-amber-50
                    px-3 py-2
                    text-xs font-medium
                    text-amber-700
                    hover:bg-amber-100
                    transition
                  "
                >
                  Low Stock
                </Link>

                <Link
                  to="/admin/products/expiring_soon"
                  className="
                    rounded-lg
                    border border-red-200
                    bg-red-50
                    px-3 py-2
                    text-xs font-medium
                    text-red-700
                    hover:bg-red-100
                    transition
                  "
                >
                  Expiring Soon
                </Link>

              </div>

            </div>

          </div>


          {/* Loading */}
          {loading ? (

            <div className="p-12 flex flex-col items-center justify-center">

              <div className="w-8 h-8 border-2 border-slate-200 border-t-slate-800 rounded-full animate-spin" />

              <p className="mt-4 text-sm text-slate-500">
                Loading products...
              </p>

            </div>

          ) : filteredProducts.length === 0 ? (

            /* Empty */
            <div className="p-12 text-center">

              <div className="mx-auto w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">

                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10"
                  />
                </svg>

              </div>

              <h3 className="mt-4 text-base font-semibold text-slate-900">
                No products found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {search
                  ? 'Try a different search term.'
                  : 'Start adding products to your inventory.'}
              </p>

              {!search && (
                <Link
                  to="/admin/products/create"
                  className="inline-flex mt-5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition"
                >
                  Add your first product
                </Link>
              )}

            </div>

          ) : (

            <>
              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto">

                <table className="w-full">

                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">

                      <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Product
                      </th>

                      <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Price
                      </th>

                      <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Stock
                      </th>

                      <th className="text-right px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Actions
                      </th>

                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {filteredProducts.map((product) => {

                      const stock = Number(product.stock || 0)

                      const stockStatus =
                        stock <= 0
                          ? 'out'
                          : stock <= 10
                            ? 'low'
                            : 'good'

                      return (
                        <tr
                          key={product.id}
                          className="hover:bg-slate-50/70 transition"
                        >

                          <td className="px-5 py-4">

                            <div className="flex items-center gap-3">

                              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-semibold">
                                {product.name?.charAt(0)?.toUpperCase() || 'P'}
                              </div>

                              <div>
                                <p className="font-semibold text-sm text-slate-900">
                                  {product.name}
                                </p>

                                <p className="text-xs text-slate-400 mt-0.5">
                                  Product #{product.id}
                                </p>
                              </div>

                            </div>

                          </td>


                          <td className="px-5 py-4">

                            <span className="text-sm font-semibold text-slate-900">
                              ₹{Number(product.price || 0).toFixed(2)}
                            </span>

                          </td>


                          <td className="px-5 py-4">

                            {stockStatus === 'out' && (
                              <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                                Out of stock
                              </span>
                            )}

                            {stockStatus === 'low' && (
                              <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                                {stock} units · Low
                              </span>
                            )}

                            {stockStatus === 'good' && (
                              <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                                {stock} units
                              </span>
                            )}

                          </td>


                          <td className="px-5 py-4">

                            <div className="flex justify-end items-center gap-2">

                              <button
                                onClick={() =>
                                  navigate(
                                    `/admin/products/${product.id}/edit`
                                  )
                                }
                                className="
                                  rounded-lg
                                  border border-slate-200
                                  px-3 py-1.5
                                  text-xs font-medium
                                  text-slate-700
                                  hover:bg-slate-100
                                  transition
                                "
                              >
                                Edit
                              </button>

                              <button
                                onClick={() =>
                                  handleDelete(product.id)
                                }
                                className="
                                  rounded-lg
                                  border border-red-100
                                  bg-red-50
                                  px-3 py-1.5
                                  text-xs font-medium
                                  text-red-600
                                  hover:bg-red-100
                                  transition
                                "
                              >
                                Delete
                              </button>

                            </div>

                          </td>

                        </tr>
                      )
                    })}

                  </tbody>

                </table>

              </div>


              {/* Mobile cards */}
              <div className="md:hidden divide-y divide-slate-100">

                {filteredProducts.map((product) => {

                  const stock = Number(product.stock || 0)

                  return (
                    <div
                      key={product.id}
                      className="p-4"
                    >

                      <div className="flex items-start justify-between gap-3">

                        <div className="flex items-center gap-3 min-w-0">

                          <div className="w-10 h-10 shrink-0 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-semibold">
                            {product.name?.charAt(0)?.toUpperCase() || 'P'}
                          </div>

                          <div className="min-w-0">

                            <p className="font-semibold text-sm text-slate-900 truncate">
                              {product.name}
                            </p>

                            <p className="text-xs text-slate-400 mt-0.5">
                              Product #{product.id}
                            </p>

                          </div>

                        </div>

                        <p className="text-sm font-semibold text-slate-900 whitespace-nowrap">
                          ₹{Number(product.price || 0).toFixed(2)}
                        </p>

                      </div>


                      <div className="mt-4 flex items-center justify-between">

                        <div>

                          {stock <= 0 ? (
                            <span className="inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                              Out of stock
                            </span>
                          ) : stock <= 10 ? (
                            <span className="inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                              {stock} units · Low
                            </span>
                          ) : (
                            <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                              {stock} units
                            </span>
                          )}

                        </div>


                        <div className="flex gap-2">

                          <button
                            onClick={() =>
                              navigate(
                                `/admin/products/${product.id}/edit`
                              )
                            }
                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(product.id)
                            }
                            className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600"
                          >
                            Delete
                          </button>

                        </div>

                      </div>

                    </div>
                  )
                })}

              </div>


              {/* Footer */}
              <div className="border-t border-slate-200 px-5 py-3 bg-slate-50">

                <p className="text-xs text-slate-500">
                  Showing{' '}
                  <span className="font-semibold text-slate-700">
                    {filteredProducts.length}
                  </span>{' '}
                  of{' '}
                  <span className="font-semibold text-slate-700">
                    {products.length}
                  </span>{' '}
                  products
                </p>

              </div>

            </>
          )}

        </div>

      </div>

    </div>
  )
}