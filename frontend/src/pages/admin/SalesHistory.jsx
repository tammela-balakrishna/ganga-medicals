import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowLeft,
  Eye,
} from "lucide-react"

import { listOrders } from "../../services/api"


export default function SalesHistory() {

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")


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

      setError(
        err.response?.data?.detail ||
        "Unable to load sales."
      )

    } finally {

      setLoading(false)

    }
  }


  return (
    <div className="mx-auto max-w-7xl space-y-6">

      <div className="flex items-center gap-4">

        <Link
          to="/admin/billing"
          className="rounded-xl border bg-white p-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>

        <div>
          <h1 className="text-2xl font-bold">
            Sales History
          </h1>

          <p className="text-sm text-slate-500">
            View completed and previous bills
          </p>
        </div>

      </div>


      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}


      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

        {loading ? (

          <div className="p-8 text-center">
            Loading sales...
          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-sm">

              <thead className="bg-slate-50 text-left">

                <tr>

                  <th className="px-5 py-4">
                    Bill
                  </th>

                  <th className="px-5 py-4">
                    Customer
                  </th>

                  <th className="px-5 py-4">
                    Payment
                  </th>

                  <th className="px-5 py-4">
                    Status
                  </th>

                  <th className="px-5 py-4">
                    Total
                  </th>

                  <th className="px-5 py-4">
                  </th>

                </tr>

              </thead>


              <tbody className="divide-y">

                {orders.map(order => (

                  <tr key={order.id}>

                    <td className="px-5 py-4 font-medium">
                      #{order.id}
                    </td>

                    <td className="px-5 py-4">
                      {order.customer_name ||
                        "Walk-in Customer"}
                    </td>

                    <td className="px-5 py-4 uppercase">
                      {order.payment_method || "-"}
                    </td>

                    <td className="px-5 py-4 capitalize">
                      {order.status}
                    </td>

                    <td className="px-5 py-4 font-semibold">
                      ₹
                      {Number(
                        order.total_amount
                      ).toFixed(2)}
                    </td>

                    <td className="px-5 py-4">

                      <Link
                        to={`/admin/billing/${order.id}`}
                        className="inline-flex rounded-lg border p-2"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  )
}