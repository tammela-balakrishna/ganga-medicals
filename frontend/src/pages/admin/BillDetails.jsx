import React, { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import {
  ArrowLeft,
  Printer,
} from "lucide-react"

import { fetchOrder } from "../../services/api"


export default function BillDetails() {

  const { id } = useParams()

  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")


  useEffect(() => {
    loadOrder()
  }, [id])


  async function loadOrder() {

    try {

      setLoading(true)

      const response =
        await fetchOrder(id)

      setOrder(response.data)

    } catch (err) {

      console.error(err)

      setError(
        err.response?.data?.detail ||
        "Unable to load bill."
      )

    } finally {

      setLoading(false)

    }
  }


  if (loading) {
    return (
      <div className="p-8 text-center">
        Loading bill...
      </div>
    )
  }


  if (error) {
    return (
      <div className="rounded-xl bg-red-50 p-4 text-red-700">
        {error}
      </div>
    )
  }


  if (!order) {
    return null
  }


  return (
    <div className="mx-auto max-w-3xl">

      <div className="mb-6 flex items-center justify-between">

        <Link
          to="/admin/billing"
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-5 w-5" />
          Billing
        </Link>


        <button
          type="button"
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-white"
        >
          <Printer className="h-4 w-4" />
          Print
        </button>

      </div>


      <div className="rounded-2xl bg-white p-8 shadow-sm">

        <div className="border-b pb-6">

          <h1 className="text-2xl font-bold">
            Ganga Medicals
          </h1>

          <p className="text-sm text-slate-500">
            Invoice #{order.id}
          </p>

        </div>


        <div className="grid gap-4 border-b py-6 md:grid-cols-2">

          <div>
            <div className="text-xs text-slate-500">
              Customer
            </div>

            <div className="font-medium">
              {order.customer_name || "Walk-in Customer"}
            </div>
          </div>


          <div>
            <div className="text-xs text-slate-500">
              Phone
            </div>

            <div>
              {order.customer_phone || "-"}
            </div>
          </div>


          <div>
            <div className="text-xs text-slate-500">
              Payment
            </div>

            <div className="uppercase">
              {order.payment_method === "cod" ? "Cash on Delivery" : order.payment_method || "-"}
            </div>
          </div>


          {order.delivery_address && (
            <div>
              <p className="text-xs text-slate-500">Delivery address</p>
              <p className="whitespace-pre-line">{order.delivery_address}</p>
            </div>
          )}

          <div>
            <div className="text-xs text-slate-500">
              Status
            </div>

            <div className="capitalize">
              {order.status}
            </div>
          </div>

        </div>


        <div className="py-6">

          <div className="grid grid-cols-5 gap-3 border-b pb-3 text-xs font-semibold text-slate-500">

            <span className="col-span-2">
              Product
            </span>

            <span>
              Batch
            </span>

            <span>
              Qty
            </span>

            <span className="text-right">
              Amount
            </span>

          </div>


          <div className="divide-y">

            {order.items?.map(item => (

              <div
                key={item.id}
                className="grid grid-cols-5 gap-3 py-4 text-sm"
              >

                <div className="col-span-2 font-medium">
                  {item.product?.name}
                </div>

                <div>
                  {item.batch_number || "-"}
                </div>

                <div>
                  {item.quantity}
                </div>

                <div className="text-right">
                  ₹
                  {(
                    Number(item.quantity) *
                    Number(item.unit_price)
                  ).toFixed(2)}
                </div>

              </div>

            ))}

          </div>

        </div>


        <div className="ml-auto max-w-xs space-y-3 border-t pt-6">

          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>
              ₹{Number(order.subtotal || 0).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Discount</span>
            <span>
              ₹{Number(order.discount || 0).toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between border-t pt-3 text-lg font-bold">
            <span>Total</span>
            <span>
              ₹{Number(order.total_amount || 0).toFixed(2)}
            </span>
          </div>

        </div>

      </div>

    </div>
  )
}