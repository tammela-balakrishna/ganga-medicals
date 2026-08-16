import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Package,
  ShoppingBag,
  IndianRupee,
  AlertTriangle,
  CalendarClock,
  ArrowRight,
  RefreshCw,
  LayoutDashboard,
  Activity,
  TrendingUp,
   Boxes,
   Receipt,
} from 'lucide-react'

import { getReports } from '../../services/api'


export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)


  const loadDashboard = async () => {
    setLoading(true)
    setError(null)

    try {
      const res = await getReports()
      setStats(res.data)
    } catch (err) {
      console.error(err)
      setError(err)
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    loadDashboard()
  }, [])


  return (
    <div className="min-h-screen bg-slate-50">


      {/* =========================================
          DASHBOARD HEADER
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

          <div className="
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-center
            sm:justify-between
          ">

            <div className="flex items-center gap-4">

              <div className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-xl
                bg-emerald-50
              ">

                <LayoutDashboard
                  className="h-6 w-6 text-emerald-600"
                />

              </div>

              <div>

                <p className="
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wider
                  text-emerald-600
                ">
                  Ganga Medicals
                </p>

                <h1 className="
                  mt-1
                  text-2xl
                  font-bold
                  tracking-tight
                  text-slate-900
                ">
                  Admin Dashboard
                </h1>

                <p className="
                  mt-1
                  text-sm
                  text-slate-500
                ">
                  Monitor your pharmacy operations and inventory.
                </p>

              </div>

            </div>


            {/* Refresh */}

            <button
              type="button"
              onClick={loadDashboard}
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
          MAIN CONTENT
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
            QUICK ACTIONS
        ====================================== */}

        <div className="
          mb-8
          grid
          gap-4
          sm:grid-cols-3
        ">

          <QuickAction
            to="/admin/products"
            icon={<Package className="h-5 w-5" />}
            title="Manage Products"
            description="Add, edit and manage medicines"
            iconClass="bg-emerald-50 text-emerald-600"
          />
          <QuickAction
  to="/admin/inventory"
  icon={<Boxes className="h-5 w-5" />}
  title="Inventory"
  description="Manage batches, stock and inventory"
  iconClass="bg-blue-50 text-blue-600"
/>
 <QuickAction
  to="/admin/billing"
  icon={<Receipt className="h-5 w-5" />}
  title="Billing"
  description="Create bills and manage sales"
  iconClass="bg-blue-50 text-blue-600"
/>
          <QuickAction
            to="/admin/products/low_stock"
            icon={<AlertTriangle className="h-5 w-5" />}
            title="Low Stock"
            description="View products that need restocking"
            iconClass="bg-amber-50 text-amber-600"
          />

          <QuickAction
            to="/admin/products/expiring_soon"
            icon={<CalendarClock className="h-5 w-5" />}
            title="Expiring Soon"
            description="Check products nearing expiry"
            iconClass="bg-red-50 text-red-600"
          />

        </div>


        {/* =====================================
            ERROR
        ====================================== */}

        {error && (

          <div
            role="alert"
            className="
              mb-8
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
            "
          >

            <div>

              <p className="font-semibold">
                Failed to load dashboard
              </p>

              <p className="mt-1 text-sm text-red-600">
                Please check your connection and try again.
              </p>

            </div>

            <button
              type="button"
              onClick={loadDashboard}
              className="
                rounded-lg
                bg-white
                px-3
                py-2
                text-sm
                font-semibold
                text-red-600
                shadow-sm
                transition
                hover:bg-red-100
              "
            >
              Try Again
            </button>

          </div>

        )}


        {/* =====================================
            LOADING
        ====================================== */}

        {loading && !stats && (

          <div className="
            grid
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3
          ">

            {[1, 2, 3, 4, 5].map((item) => (

              <div
                key={item}
                className="
                  h-36
                  animate-pulse
                  rounded-2xl
                  bg-slate-200
                "
              />

            ))}

          </div>

        )}


        {/* =====================================
            STATISTICS
        ====================================== */}

        {stats && (

          <>

            <div className="
              mb-5
              flex
              items-center
              gap-2
            ">

              <Activity className="h-5 w-5 text-emerald-600" />

              <h2 className="
                text-lg
                font-bold
                text-slate-900
              ">
                Overview
              </h2>

            </div>


            <div className="
              grid
              gap-5
              sm:grid-cols-2
              lg:grid-cols-3
            ">


              {/* Products */}

              <StatCard
                title="Total Products"
                value={stats.products_count}
                icon={<Package className="h-5 w-5" />}
                iconClass="bg-emerald-50 text-emerald-600"
                description="Products in inventory"
              />


              {/* Orders */}

              <StatCard
                title="Total Orders"
                value={stats.orders_count}
                icon={<ShoppingBag className="h-5 w-5" />}
                iconClass="bg-blue-50 text-blue-600"
                description="Orders received"
              />


              {/* Sales */}

              <StatCard
                title="Total Sales"
                value={`₹${stats.total_sales}`}
                icon={<IndianRupee className="h-5 w-5" />}
                iconClass="bg-violet-50 text-violet-600"
                description="Total revenue"
                highlight
              />


              {/* Low stock */}

              <StatCard
                title="Low Stock"
                value={stats.low_stock_count}
                icon={<AlertTriangle className="h-5 w-5" />}
                iconClass="bg-amber-50 text-amber-600"
                description="Products need attention"
                warning={stats.low_stock_count > 0}
              />


              {/* Expiring */}

              <StatCard
                title="Expiring Soon"
                value={stats.expiring_soon_count}
                icon={<CalendarClock className="h-5 w-5" />}
                iconClass="bg-red-50 text-red-600"
                description="Products nearing expiry"
                warning={stats.expiring_soon_count > 0}
              />


              {/* Performance card */}

              <div className="
                rounded-2xl
                bg-gradient-to-br
                from-emerald-600
                to-teal-700
                p-6
                text-white
                shadow-lg
                shadow-emerald-600/10
              ">

                <div className="
                  flex
                  items-center
                  justify-between
                ">

                  <div className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-white/15
                  ">

                    <TrendingUp className="h-5 w-5" />

                  </div>

                  <span className="
                    rounded-full
                    bg-white/10
                    px-2.5
                    py-1
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-wide
                  ">
                    Pharmacy
                  </span>

                </div>

                <h3 className="
                  mt-5
                  text-lg
                  font-bold
                ">
                  Ganga Medicals
                </h3>

                <p className="
                  mt-2
                  text-sm
                  leading-relaxed
                  text-green-50/80
                ">
                  Manage your pharmacy inventory,
                  products and orders efficiently.
                </p>

              </div>

            </div>


            {/* =================================
                INVENTORY ALERTS
            ================================== */}

            <div className="
              mt-8
              grid
              gap-5
              lg:grid-cols-2
            ">


              {/* Low Stock Alert */}

              <div className="
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
              ">

                <div className="
                  flex
                  items-start
                  justify-between
                ">

                  <div className="flex gap-3">

                    <div className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-xl
                      bg-amber-50
                    ">

                      <AlertTriangle
                        className="h-5 w-5 text-amber-600"
                      />

                    </div>

                    <div>

                      <h3 className="
                        font-bold
                        text-slate-900
                      ">
                        Stock Monitoring
                      </h3>

                      <p className="
                        mt-1
                        text-xs
                        text-slate-500
                      ">
                        Keep your inventory healthy
                      </p>

                    </div>

                  </div>

                </div>


                <div className="
                  mt-5
                  flex
                  items-center
                  justify-between
                  rounded-xl
                  bg-amber-50
                  p-4
                ">

                  <div>

                    <p className="
                      text-2xl
                      font-bold
                      text-amber-700
                    ">
                      {stats.low_stock_count}
                    </p>

                    <p className="
                      mt-1
                      text-xs
                      text-amber-700/70
                    ">
                      Low stock products
                    </p>

                  </div>

                  <Link
                    to="/admin/products/low_stock"
                    className="
                      inline-flex
                      items-center
                      gap-1
                      text-xs
                      font-semibold
                      text-amber-700
                      hover:text-amber-800
                    "
                  >
                    View

                    <ArrowRight className="h-3.5 w-3.5" />

                  </Link>

                </div>

              </div>


              {/* Expiry Alert */}

              <div className="
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
              ">

                <div className="flex gap-3">

                  <div className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-red-50
                  ">

                    <CalendarClock
                      className="h-5 w-5 text-red-600"
                    />

                  </div>

                  <div>

                    <h3 className="
                      font-bold
                      text-slate-900
                    ">
                      Expiry Monitoring
                    </h3>

                    <p className="
                      mt-1
                      text-xs
                      text-slate-500
                    ">
                      Monitor medicines nearing expiry
                    </p>

                  </div>

                </div>


                <div className="
                  mt-5
                  flex
                  items-center
                  justify-between
                  rounded-xl
                  bg-red-50
                  p-4
                ">

                  <div>

                    <p className="
                      text-2xl
                      font-bold
                      text-red-700
                    ">
                      {stats.expiring_soon_count}
                    </p>

                    <p className="
                      mt-1
                      text-xs
                      text-red-700/70
                    ">
                      Products expiring soon
                    </p>

                  </div>

                  <Link
                    to="/admin/products/expiring_soon"
                    className="
                      inline-flex
                      items-center
                      gap-1
                      text-xs
                      font-semibold
                      text-red-700
                      hover:text-red-800
                    "
                  >
                    View

                    <ArrowRight className="h-3.5 w-3.5" />

                  </Link>

                </div>

              </div>

            </div>

          </>

        )}

      </main>

    </div>
  )
}


/* =========================================
   STAT CARD
========================================= */

function StatCard({
  title,
  value,
  icon,
  iconClass,
  description,
  highlight = false,
  warning = false,
}) {
  return (
    <div className={`
      group
      rounded-2xl
      border
      bg-white
      p-6
      shadow-sm
      transition
      hover:-translate-y-0.5
      hover:shadow-md

      ${
        warning
          ? 'border-amber-200'
          : 'border-slate-200'
      }
    `}>

      <div className="
        flex
        items-start
        justify-between
      ">

        <div className={`
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          ${iconClass}
        `}>

          {icon}

        </div>

        {highlight && (

          <span className="
            rounded-full
            bg-emerald-50
            px-2.5
            py-1
            text-[10px]
            font-semibold
            text-emerald-700
          ">
            Revenue
          </span>

        )}

      </div>


      <div className="mt-5">

        <p className="
          text-sm
          font-medium
          text-slate-500
        ">
          {title}
        </p>

        <p className="
          mt-1
          text-3xl
          font-bold
          tracking-tight
          text-slate-900
        ">
          {value}
        </p>

        <p className="
          mt-2
          text-xs
          text-slate-400
        ">
          {description}
        </p>

      </div>

    </div>
  )
}


/* =========================================
   QUICK ACTION
========================================= */

function QuickAction({
  to,
  icon,
  title,
  description,
  iconClass,
}) {
  return (
    <Link
      to={to}
      className="
        group
        flex
        items-center
        gap-4
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        transition
        hover:-translate-y-0.5
        hover:border-emerald-200
        hover:shadow-md
      "
    >

      <div className={`
        flex
        h-11
        w-11
        shrink-0
        items-center
        justify-center
        rounded-xl
        ${iconClass}
      `}>

        {icon}

      </div>


      <div className="min-w-0 flex-1">

        <h3 className="
          text-sm
          font-bold
          text-slate-900
        ">
          {title}
        </h3>

        <p className="
          mt-1
          text-xs
          text-slate-500
        ">
          {description}
        </p>

      </div>


      <ArrowRight className="
        h-4
        w-4
        shrink-0
        text-slate-300
        transition
        group-hover:translate-x-1
        group-hover:text-emerald-600
      " />

    </Link>
  )
}