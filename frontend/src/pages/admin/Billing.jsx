import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  FileText,
  Plus,
  Receipt,
} from "lucide-react"

import { listOrders } from "../../services/api"


export default function Billing() {

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)


  useEffect(() => {
    loadOrders()
  }, [])


  async function loadOrders() {

    try {

      setLoading(true)

      const response =
        await listOrders()

      setOrders(
        response.data?.results ||
        response.data ||
        []
      )

    } catch (err) {

      console.error(err)

    } finally {

      setLoading(false)

    }
  }


  const totalSales =
    orders.reduce(
      (sum, order) =>
        sum +
        Number(order.total_amount || 0),
      0
    )


  return (
    <div className="mx-auto max-w-7xl space-y-6">

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-2xl font-bold">
            Billing
          </h1>

          <p className="text-sm text-slate-500">
            Manage medical store sales and invoices
          </p>

        </div>


        <div className="flex gap-3">

          <Link
            to="/admin/billing/history"
            className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-3 font-semibold"
          >
            <FileText className="h-4 w-4" />
            Sales History
          </Link>


          <Link
            to="/admin/billing/new"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" />
            New Bill
          </Link>

        </div>

      </div>


      <div className="grid gap-4 md:grid-cols-3">

        <div className="rounded-2xl bg-white p-5 shadow-sm">

          <div className="text-sm text-slate-500">
            Total Bills
          </div>

          <div className="mt-2 text-2xl font-bold">
            {orders.length}
          </div>

        </div>


        <div className="rounded-2xl bg-white p-5 shadow-sm">

          <div className="text-sm text-slate-500">
            Total Sales
          </div>

          <div className="mt-2 text-2xl font-bold">
            ₹{totalSales.toFixed(2)}
          </div>

        </div>


        <div className="rounded-2xl bg-white p-5 shadow-sm">

          <div className="text-sm text-slate-500">
            Latest Bill
          </div>

          <div className="mt-2 text-2xl font-bold">
            {orders.length
              ? `#${orders[0].id}`
              : "-"}
          </div>

        </div>

      </div>


      <div className="rounded-2xl bg-white p-5 shadow-sm">

        <div className="mb-4 flex items-center gap-2">

          <Receipt className="h-5 w-5" />

          <h2 className="font-semibold">
            Recent Bills
          </h2>

        </div>


        {loading ? (

          <div className="py-8 text-center">
            Loading...
          </div>

        ) : orders.length === 0 ? (

          <div className="py-8 text-center text-slate-500">
            No bills yet.
          </div>

        ) : (

          <div className="divide-y">

            {orders.slice(0, 10).map(order => (

              <Link
                key={order.id}
                to={`/admin/billing/${order.id}`}
                className="flex items-center justify-between gap-4 py-4 hover:bg-slate-50"
              >

                <div>

                  <div className="font-semibold">
                    Bill #{order.id}
                  </div>

                  <div className="text-sm text-slate-500">
                    {order.customer_name ||
                      "Walk-in Customer"}
                  </div>

                </div>


                <div className="text-right">

                  <div className="font-semibold">
                    ₹
                    {Number(
                      order.total_amount
                    ).toFixed(2)}
                  </div>

                  <div className="text-xs uppercase text-slate-500">
                    {order.payment_method || "-"}
                  </div>

                </div>

              </Link>

            ))}

          </div>

        )}

      </div>

    </div>
  )
}