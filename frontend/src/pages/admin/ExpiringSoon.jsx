import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarClock,
  Package,
  AlertTriangle,
  RefreshCw,
  ArrowRight,
  Search,
  Clock,
} from 'lucide-react'

import { expiringSoonProducts } from '../../services/api'


export default function ExpiringSoon() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')


  const loadProducts = async () => {
    setLoading(true)
    setError('')

    try {
      const res = await expiringSoonProducts({
        days: 30,
      })

      setItems(res.data)
    } catch (e) {
      console.error(e)
      setError(
        'Failed to load expiring products.'
      )
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    loadProducts()
  }, [])


  /*
   * Filter products
   */

  const filteredItems = items.filter((item) =>
    item.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  )


  /*
   * Calculate days remaining
   */

  const getDaysRemaining = (expiryDate) => {
    if (!expiryDate) return null

    const today = new Date()

    const expiry = new Date(expiryDate)

    today.setHours(0, 0, 0, 0)
    expiry.setHours(0, 0, 0, 0)

    const difference =
      expiry.getTime() - today.getTime()

    return Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    )
  }


  /*
   * Format date
   */

  const formatDate = (date) => {
    if (!date) return 'N/A'

    return new Date(date).toLocaleDateString(
      'en-IN',
      {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }
    )
  }


  /*
   * Expiry status
   */

  const getExpiryStatus = (days) => {
    if (days === null) {
      return {
        label: 'Unknown',
        className:
          'bg-slate-100 text-slate-600',
      }
    }

    if (days < 0) {
      return {
        label: 'Expired',
        className:
          'bg-red-100 text-red-700',
      }
    }

    if (days <= 7) {
      return {
        label: 'Critical',
        className:
          'bg-red-100 text-red-700',
      }
    }

    if (days <= 15) {
      return {
        label: 'Urgent',
        className:
          'bg-orange-100 text-orange-700',
      }
    }

    return {
      label: 'Expiring Soon',
      className:
        'bg-amber-100 text-amber-700',
    }
  }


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

          <Link
            to="/admin"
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

          </Link>


          {/* Header content */}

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
                bg-red-50
              ">

                <CalendarClock
                  className="h-6 w-6 text-red-600"
                />

              </div>

              <div>

                <p className="
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wider
                  text-red-600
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
                  Expiring Soon
                </h1>

                <p className="
                  mt-1
                  text-sm
                  text-slate-500
                ">
                  Products expiring within the next 30 days.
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

            <div className="flex items-center gap-3">

              <AlertTriangle className="h-5 w-5" />

              <p className="text-sm font-medium">
                {error}
              </p>

            </div>

            <button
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
            title="Expiring Products"
            value={items.length}
            description="Within 30 days"
          />


          {/* Critical */}

          <SummaryCard
            icon={
              <AlertTriangle className="h-5 w-5" />
            }
            iconClass="bg-red-50 text-red-600"
            title="Critical"
            value={
              items.filter(
                (item) =>
                  getDaysRemaining(item.expiry_date) <= 7
              ).length
            }
            description="7 days or less"
          />


          {/* Urgent */}

          <SummaryCard
            icon={
              <Clock className="h-5 w-5" />
            }
            iconClass="bg-amber-50 text-amber-600"
            title="Upcoming"
            value={
              items.filter((item) => {
                const days =
                  getDaysRemaining(item.expiry_date)

                return days > 7 && days <= 30
              }).length
            }
            description="8–30 days remaining"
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


          {/* Table header */}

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
                Expiring Products
              </h2>

              <p className="
                mt-1
                text-xs
                text-slate-500
              ">
                Review products that require attention.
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


          {/* Loading */}

          {loading && (

            <div className="
              space-y-3
              p-6
            ">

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


          {/* Empty */}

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

                <CalendarClock
                  className="h-7 w-7 text-emerald-600"
                />

              </div>

              <h3 className="
                mt-5
                font-bold
                text-slate-900
              ">
                No expiring products
              </h3>

              <p className="
                mt-2
                max-w-sm
                text-sm
                text-slate-500
              ">
                Great! There are currently no products
                expiring within the next 30 days.
              </p>

            </div>

          )}


          {/* No search results */}

          {!loading &&
            items.length > 0 &&
            filteredItems.length === 0 && (

              <div className="
                p-10
                text-center
              ">

                <Search className="
                  mx-auto
                  h-8
                  w-8
                  text-slate-300"                />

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


          {/* Desktop table */}

          {!loading &&
            filteredItems.length > 0 && (

              <div className="overflow-x-auto">

                <table className="
                  w-full
                  min-w-[700px]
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
                        Expiry Date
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
                        Time Remaining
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

                    </tr>

                  </thead>


                  <tbody className="
                    divide-y
                    divide-slate-100
                  ">

                    {filteredItems.map((item) => {

                      const days =
                        getDaysRemaining(
                          item.expiry_date
                        )

                      const status =
                        getExpiryStatus(days)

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


                          {/* Expiry */}

                          <td className="px-6 py-4">

                            <div className="
                              flex
                              items-center
                              gap-2
                              text-sm
                              font-medium
                              text-slate-700
                            ">

                              <CalendarClock
                                className="h-4 w-4 text-slate-400"
                              />

                              {formatDate(
                                item.expiry_date
                              )}

                            </div>

                          </td>


                          {/* Days */}

                          <td className="px-6 py-4">

                            <span className={`
                              text-sm
                              font-semibold

                              ${
                                days <= 7
                                  ? 'text-red-600'
                                  : days <= 15
                                    ? 'text-orange-600'
                                    : 'text-amber-600'
                              }
                            `}>

                              {days < 0
                                ? `${Math.abs(days)} days ago`
                                : days === 0
                                  ? 'Expires today'
                                  : `${days} days`
                              }

                            </span>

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

                        </tr>

                      )

                    })}

                  </tbody>

                </table>

              </div>

            )}


          {/* Mobile cards */}

          {!loading &&
            filteredItems.length > 0 && (

              <div className="
                divide-y
                divide-slate-100
                md:hidden
              ">

                {filteredItems.map((item) => {

                  const days =
                    getDaysRemaining(
                      item.expiry_date
                    )

                  const status =
                    getExpiryStatus(days)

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


                      <div className="
                        mt-4
                        grid
                        grid-cols-2
                        gap-3
                      ">

                        <div className="
                          rounded-xl
                          bg-slate-50
                          p-3
                        ">

                          <p className="
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-400
                          ">
                            Expiry
                          </p>

                          <p className="
                            mt-1
                            text-sm
                            font-semibold
                            text-slate-700
                          ">
                            {formatDate(
                              item.expiry_date
                            )}
                          </p>

                        </div>


                        <div className="
                          rounded-xl
                          bg-slate-50
                          p-3
                        ">

                          <p className="
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-400
                          ">
                            Remaining
                          </p>

                          <p className={`
                            mt-1
                            text-sm
                            font-semibold

                            ${
                              days <= 7
                                ? 'text-red-600'
                                : days <= 15
                                  ? 'text-orange-600'
                                  : 'text-amber-600'
                            }
                          `}>

                            {days < 0
                              ? `${Math.abs(days)} days ago`
                              : days === 0
                                ? 'Today'
                                : `${days} days`
                            }

                          </p>

                        </div>

                      </div>

                    </div>

                  )

                })}

              </div>

            )}

        </section>


        {/* =====================================
            FOOTER ACTION
        ====================================== */}

        <div className="
          mt-6
          flex
          justify-end
        ">

          <Link
            to="/admin/products"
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

            Manage Products

            <ArrowRight className="h-4 w-4" />

          </Link>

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

      <div className="
        flex
        items-center
        justify-between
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