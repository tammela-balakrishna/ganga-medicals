import { Link, useNavigate } from 'react-router-dom'
import React, { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Package,
  RefreshCw,
  Search,
  Boxes,
  ShoppingCart,
} from 'lucide-react'

import { lowStockProducts } from '../../services/api'
const navigate = useNavigate()

export default function LowStock() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')


  const loadProducts = async () => {
    setLoading(true)
    setError('')

    try {
      const res = await lowStockProducts({
        threshold: 10,
      })

      setItems(res.data)
    } catch (e) {
      console.error(e)

      setError(
        'Failed to load low-stock products.'
      )
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    loadProducts()
  }, [])


  /*
   * Search
   */

  const filteredItems = items.filter((item) =>
    item.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  )


  /*
   * Stock status
   */

  const getStockStatus = (stock) => {
    if (stock <= 0) {
      return {
        label: 'Out of Stock',
        className: 'bg-red-100 text-red-700',
      }
    }

    if (stock <= 5) {
      return {
        label: 'Critical',
        className: 'bg-red-100 text-red-700',
      }
    }

    return {
      label: 'Low Stock',
      className: 'bg-amber-100 text-amber-700',
    }
  }


  /*
   * Django Admin product URL
   *
   * Development:
   * http://127.0.0.1:8000/admin/products/1/change/
   *
   * Production:
   * Change VITE_DJANGO_ADMIN_URL in .env
   */

<button
  type="button"
  onClick={() => navigate(`/admin/products/${id}/edit`)}
  className="
    rounded-lg
    border border-slate-200
    px-3 py-1.5
    text-xs font-medium
    text-slate-700
    hover:bg-slate-100
  "
>
  Manage
</button>


  return (
    <div className="min-h-screen bg-slate-50">


      {/* =========================================
          HEADER
      ========================================== */}

      <div className="
        border-b
        border-slate-200
        bg-white
      ">

        <div className="
          mx-auto
          max-w-7xl
          px-4
          py-6
          sm:px-6
          lg:px-8
        ">

          {/* Back */}

          <a
            href="/admin"
            className="
              mb-4
              inline-flex
              items-center
              gap-2
              text-sm
              font-medium
              text-slate-500
              transition
              hover:text-emerald-600
            "
          >

            <ArrowLeft className="h-4 w-4" />

            Back to Dashboard

          </a>


          {/* Header */}

          <div className="
            flex
            flex-col
            gap-5
            sm:flex-row
            sm:items-center
            sm:justify-between
          ">

            <div className="
              flex
              items-center
              gap-4
            ">

              <div className="
                flex
                h-12
                w-12
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-amber-50
              ">

                <AlertTriangle
                  className="h-6 w-6 text-amber-600"
                />

              </div>


              <div>

                <p className="
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wider
                  text-amber-600
                ">
                  Inventory Alert
                </p>

                <h1 className="
                  mt-1
                  text-2xl
                  font-bold
                  tracking-tight
                  text-slate-900
                ">
                  Low Stock Products
                </h1>

                <p className="
                  mt-1
                  text-sm
                  text-slate-500
                ">
                  Products with stock below 10 units.
                </p>

              </div>

            </div>


            {/* Refresh */}

            <button
              type="button"
              onClick={loadProducts}
              disabled={loading}
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-2.5
                text-sm
                font-semibold
                text-slate-700
                shadow-sm
                transition
                hover:bg-slate-50
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >

              <RefreshCw
                className={`
                  h-4
                  w-4
                  ${loading ? 'animate-spin' : ''}
                `}
              />

              Refresh

            </button>

          </div>

        </div>

      </div>


      {/* =========================================
          MAIN
      ========================================== */}

      <main className="
        mx-auto
        max-w-7xl
        px-4
        py-8
        sm:px-6
        lg:px-8
      ">


        {/* =====================================
            ERROR
        ====================================== */}

        {error && (

          <div className="
            mb-6
            flex
            items-center
            justify-between
            gap-4
            rounded-2xl
            border
            border-red-200
            bg-red-50
            p-5
            text-red-700
          ">

            <div className="
              flex
              items-center
              gap-3
            ">

              <AlertTriangle className="h-5 w-5" />

              <p className="text-sm font-medium">
                {error}
              </p>

            </div>

            <button
              type="button"
              onClick={loadProducts}
              className="
                rounded-lg
                bg-white
                px-3
                py-2
                text-xs
                font-semibold
                text-red-600
                shadow-sm
                hover:bg-red-100
              "
            >
              Try Again
            </button>

          </div>

        )}


        {/* =====================================
            SUMMARY CARDS
        ====================================== */}

        <div className="
          mb-6
          grid
          gap-4
          sm:grid-cols-3
        ">


          {/* Total */}

          <SummaryCard
            icon={
              <Package className="h-5 w-5" />
            }
            iconClass="bg-slate-100 text-slate-600"
            title="Low Stock Products"
            value={items.length}
            description="Below 10 units"
          />


          {/* Critical */}

          <SummaryCard
            icon={
              <AlertTriangle className="h-5 w-5" />
            }
            iconClass="bg-red-50 text-red-600"
            title="Critical Stock"
            value={
              items.filter(
                (item) =>
                  Number(item.stock) <= 5
              ).length
            }
            description="5 units or less"
          />


          {/* Out of stock */}

          <SummaryCard
            icon={
              <Boxes className="h-5 w-5" />
            }
            iconClass="bg-orange-50 text-orange-600"
            title="Out of Stock"
            value={
              items.filter(
                (item) =>
                  Number(item.stock) <= 0
              ).length
            }
            description="Requires immediate action"
          />

        </div>


        {/* =====================================
            PRODUCT TABLE
        ====================================== */}

        <section className="
          overflow-hidden
          rounded-2xl
          border
          border-slate-200
          bg-white
          shadow-sm
        ">


          {/* Table Header */}

          <div className="
            flex
            flex-col
            gap-4
            border-b
            border-slate-100
            p-5
            sm:flex-row
            sm:items-center
            sm:justify-between
            sm:px-6
          ">

            <div>

              <h2 className="
                font-bold
                text-slate-900
              ">
                Inventory Alerts
              </h2>

              <p className="
                mt-1
                text-xs
                text-slate-500
              ">
                Review and update products that need restocking.
              </p>

            </div>


            {/* Search */}

            <div className="
              relative
              w-full
              sm:w-64
            ">

              <Search
                className="
                  absolute
                  left-3
                  top-1/2
                  h-4
                  w-4
                  -translate-y-1/2
                  text-slate-400
                "
              />

              <input
                type="search"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search products..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  py-2.5
                  pl-10
                  pr-4
                  text-sm
                  outline-none
                  transition
                  placeholder:text-slate-400
                  focus:border-emerald-500
                  focus:bg-white
                  focus:ring-4
                  focus:ring-emerald-500/10
                "
              />

            </div>

          </div>


          {/* =================================
              LOADING
          ================================== */}

          {loading && (

            <div className="space-y-3 p-6">

              {[1, 2, 3, 4].map((item) => (

                <div
                  key={item}
                  className="
                    h-16
                    animate-pulse
                    rounded-xl
                    bg-slate-100
                  "
                />

              ))}

            </div>

          )}


          {/* =================================
              EMPTY
          ================================== */}

          {!loading && items.length === 0 && (

            <div className="
              flex
              min-h-[300px]
              flex-col
              items-center
              justify-center
              px-6
              text-center
            ">

              <div className="
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-full
                bg-emerald-50
              ">

                <Package
                  className="h-7 w-7 text-emerald-600"
                />

              </div>

              <h3 className="
                mt-5
                font-bold
                text-slate-900
              ">
                Inventory looks good
              </h3>

              <p className="
                mt-2
                max-w-sm
                text-sm
                text-slate-500
              ">
                No products are currently below the
                low-stock threshold.
              </p>

            </div>

          )}


          {/* =================================
              SEARCH EMPTY
          ================================== */}

          {!loading &&
            items.length > 0 &&
            filteredItems.length === 0 && (

              <div className="
                p-10
                text-center
              ">

                <Search
                  className="
                    mx-auto
                    h-8
                    w-8
                    text-slate-300
                  "
                />

                <p className="
                  mt-3
                  text-sm
                  font-medium
                  text-slate-600
                ">
                  No products found
                </p>

              </div>

            )}


          {/* =================================
              DESKTOP TABLE
          ================================== */}

          {!loading &&
            filteredItems.length > 0 && (

              <div className="overflow-x-auto">

                <table className="
                  w-full
                  min-w-[800px]
                  text-left
                ">

                  <thead>

                    <tr className="
                      border-b
                      border-slate-100
                      bg-slate-50/70
                    ">

                      <th className="
                        px-6
                        py-4
                        text-xs
                        font-semibold
                        uppercase
                        tracking-wide
                        text-slate-400
                      ">
                        Product
                      </th>

                      <th className="
                        px-6
                        py-4
                        text-xs
                        font-semibold
                        uppercase
                        tracking-wide
                        text-slate-400
                      ">
                        Current Stock
                      </th>

                      <th className="
                        px-6
                        py-4
                        text-xs
                        font-semibold
                        uppercase
                        tracking-wide
                        text-slate-400
                      ">
                        Status
                      </th>

                      <th className="
                        px-6
                        py-4
                        text-right
                        text-xs
                        font-semibold
                        uppercase
                        tracking-wide
                        text-slate-400
                      ">
                        Action
                      </th>

                    </tr>

                  </thead>


                  <tbody className="
                    divide-y
                    divide-slate-100
                  ">

                    {filteredItems.map((item) => {

                      const stock =
                        Number(item.stock)

                      const status =
                        getStockStatus(stock)

                      return (

                        <tr
                          key={item.id}
                          className="
                            transition
                            hover:bg-slate-50
                          "
                        >

                          {/* Product */}

                          <td className="px-6 py-4">

                            <div className="
                              flex
                              items-center
                              gap-3
                            ">

                              <div className="
                                flex
                                h-10
                                w-10
                                shrink-0
                                items-center
                                justify-center
                                rounded-xl
                                bg-slate-100
                              ">

                                <Package
                                  className="h-5 w-5 text-slate-500"
                                />

                              </div>

                              <div>

                                <p className="
                                  text-sm
                                  font-semibold
                                  text-slate-900
                                ">
                                  {item.name}
                                </p>

                                {item.brand && (

                                  <p className="
                                    mt-0.5
                                    text-xs
                                    text-slate-500
                                  ">
                                    {item.brand}
                                  </p>

                                )}

                              </div>

                            </div>

                          </td>


                          {/* Stock */}

                          <td className="px-6 py-4">

                            <div className="
                              flex
                              items-center
                              gap-3
                            ">

                              <span className={`
                                text-lg
                                font-bold

                                ${
                                  stock <= 5
                                    ? 'text-red-600'
                                    : 'text-amber-600'
                                }
                              `}>
                                {stock}
                              </span>

                              <span className="
                                text-xs
                                text-slate-400
                              ">
                                units
                              </span>

                            </div>

                          </td>


                          {/* Status */}

                          <td className="px-6 py-4">

                            <span className={`
                              inline-flex
                              items-center
                              rounded-full
                              px-3
                              py-1.5
                              text-xs
                              font-semibold
                              ${status.className}
                            `}>

                              {status.label}

                            </span>

                          </td>


                          {/* Action */}

                          <td className="
                            px-6
                            py-4
                            text-right
                          ">

                            <a
                              href={getAdminProductUrl(item.id)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-xl
                                bg-emerald-600
                                px-4
                                py-2.5
                                text-xs
                                font-semibold
                                text-white
                                shadow-sm
                                transition
                                hover:bg-emerald-700
                                hover:shadow-md
                              "
                            >

                              Manage Product

                              <ArrowRight
                                className="h-3.5 w-3.5"
                              />

                            </a>

                          </td>

                        </tr>

                      )

                    })}

                  </tbody>

                </table>

              </div>

            )}


          {/* =================================
              MOBILE CARDS
          ================================== */}

          {!loading &&
            filteredItems.length > 0 && (

              <div className="
                divide-y
                divide-slate-100
                md:hidden
              ">

                {filteredItems.map((item) => {

                  const stock =
                    Number(item.stock)

                  const status =
                    getStockStatus(stock)

                  return (

                    <div
                      key={item.id}
                      className="p-5"
                    >

                      <div className="
                        flex
                        items-start
                        justify-between
                        gap-4
                      ">

                        <div className="
                          flex
                          gap-3
                        ">

                          <div className="
                            flex
                            h-10
                            w-10
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-slate-100
                          ">

                            <Package
                              className="h-5 w-5 text-slate-500"
                            />

                          </div>

                          <div>

                            <p className="
                              text-sm
                              font-semibold
                              text-slate-900
                            ">
                              {item.name}
                            </p>

                            {item.brand && (

                              <p className="
                                mt-1
                                text-xs
                                text-slate-500
                              ">
                                {item.brand}
                              </p>

                            )}

                          </div>

                        </div>


                        <span className={`
                          shrink-0
                          rounded-full
                          px-2.5
                          py-1
                          text-[10px]
                          font-semibold
                          ${status.className}
                        `}>

                          {status.label}

                        </span>

                      </div>


                      {/* Stock information */}

                      <div className="
                        mt-4
                        rounded-xl
                        bg-slate-50
                        p-4
                      ">

                        <div className="
                          flex
                          items-center
                          justify-between
                        ">

                          <div>

                            <p className="
                              text-[10px]
                              font-semibold
                              uppercase
                              tracking-wide
                              text-slate-400
                            ">
                              Current Stock
                            </p>

                            <p className={`
                              mt-1
                              text-xl
                              font-bold

                              ${
                                stock <= 5
                                  ? 'text-red-600'
                                  : 'text-amber-600'
                              }
                            `}>
                              {stock}
                              <span className="
                                ml-1
                                text-xs
                                font-medium
                                text-slate-400
                              ">
                                units
                              </span>
                            </p>

                          </div>


                          <a
                            href={getAdminProductUrl(item.id)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                              inline-flex
                              items-center
                              gap-2
                              rounded-xl
                              bg-emerald-600
                              px-4
                              py-2.5
                              text-xs
                              font-semibold
                              text-white
                              shadow-sm
                              transition
                              hover:bg-emerald-700
                            "
                          >

                            Manage

                            <ArrowRight
                              className="h-3.5 w-3.5"
                            />

                          </a>

                        </div>

                      </div>

                    </div>

                  )

                })}

              </div>

            )}

        </section>


        {/* =====================================
            FOOTER
        ====================================== */}

        <div className="
          mt-6
          flex
          items-center
          justify-between
          gap-4
        ">

          <p className="
            text-xs
            text-slate-400
          ">
            Low stock threshold: 10 units
          </p>

          <a
            href="http://127.0.0.1:8000/admin/products/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              border
              border-slate-200
              bg-white
              px-4
              py-2.5
              text-sm
              font-semibold
              text-slate-700
              shadow-sm
              transition
              hover:bg-slate-50
            "
          >

            Manage All Products

            <ArrowRight className="h-4 w-4" />

          </a>

        </div>

      </main>

    </div>
  )
}


/* =========================================
   SUMMARY CARD
========================================= */

function SummaryCard({
  icon,
  iconClass,
  title,
  value,
  description,
}) {
  return (
    <div className="
      rounded-2xl
      border
      border-slate-200
      bg-white
      p-5
      shadow-sm
    ">

      <div className={`
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-xl
        ${iconClass}
      `}>

        {icon}

      </div>

      <p className="
        mt-4
        text-xs
        font-medium
        text-slate-500
      ">
        {title}
      </p>

      <p className="
        mt-1
        text-2xl
        font-bold
        text-slate-900
      ">
        {value}
      </p>

      <p className="
        mt-1
        text-xs
        text-slate-400
      ">
        {description}
      </p>

    </div>
  )
}