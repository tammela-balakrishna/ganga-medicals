import React, { useEffect, useState } from 'react'
import {
  Boxes,
  RefreshCw,
  Search,
  Plus,
  AlertTriangle,
  CalendarClock,
} from 'lucide-react'

import {
  fetchInventory,
  fetchLowStockInventory,
  fetchExpiringInventory,
  fetchStockHistory,
} from '../../services/api'


export default function Inventory() {
  const [batches, setBatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [transactions, setTransactions] = useState([])
const [historyLoading, setHistoryLoading] = useState(false)
const [lowStock, setLowStock] = useState([])
const [expiring, setExpiring] = useState([])
const [alertLoading, setAlertLoading] = useState(false)
const loadInventory = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetchInventory()

      setBatches(
        response.data?.results ||
        response.data ||
        []
      )
    } catch (err) {
      console.error('Inventory loading failed:', err)

      setError(
        err.response?.data?.detail ||
        'Failed to load inventory.'
      )
    } finally {
      setLoading(false)
    }
  }

  const loadInventoryAlerts = async () => {
  try {
    setAlertLoading(true)

    const [lowStockResponse, expiringResponse] =
      await Promise.all([
        fetchLowStockInventory(),
        fetchExpiringInventory(),
      ])

    setLowStock(
      lowStockResponse.data?.results ||
      lowStockResponse.data ||
      []
    )

    setExpiring(
      expiringResponse.data?.results ||
      expiringResponse.data ||
      []
    )
  } catch (err) {
    console.error(
      'Inventory alerts loading failed:',
      err
    )
  } finally {
    setAlertLoading(false)
  }
}
const loadStockHistory = async () => {
  try {
    setHistoryLoading(true)

    const response = await fetchStockHistory()

    setTransactions(
      response.data?.results || response.data || []
    )
  } catch (err) {
    console.error('Stock history loading failed:', err)
  } finally {
    setHistoryLoading(false)
  }
}


useEffect(() => {
  loadInventory()
  loadStockHistory()
  loadInventoryAlerts()
}, [])


  const filteredBatches = batches.filter((batch) => {
    const productName =
      batch.product_name?.toLowerCase() || ''

    const batchNumber =
      batch.batch_number?.toLowerCase() || ''

    const searchValue =
      search.toLowerCase()

    return (
      productName.includes(searchValue) ||
      batchNumber.includes(searchValue)
    )
  })


  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}

      <div className="border-b border-slate-200 bg-white">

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
                bg-blue-50
              ">
                <Boxes className="h-6 w-6 text-blue-600" />
              </div>

              <div>

                <p className="
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wider
                  text-blue-600
                ">
                  Ganga Medicals
                </p>

                <h1 className="
                  mt-1
                  text-2xl
                  font-bold
                  text-slate-900
                ">
                  Inventory
                </h1>

                <p className="
                  mt-1
                  text-sm
                  text-slate-500
                ">
                  Manage medicine batches and stock.
                </p>

              </div>

            </div>


            <div className="flex gap-3">

              <button
                type="button"
                onClick={loadInventory}
                disabled={loading}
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
                  hover:bg-slate-50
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


              <button
                type="button"
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-emerald-600
                  px-4
                  py-2.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  hover:bg-emerald-700
                "
              >

                <Plus className="h-4 w-4" />

                Add Batch

              </button>

            </div>

          </div>

        </div>

      </div>


      {/* CONTENT */}

      <main className="
        mx-auto
        max-w-7xl
        px-4
        py-8
        sm:px-6
        lg:px-8
      ">


        {/* SEARCH */}

        <div className="
          mb-6
          rounded-2xl
          border
          border-slate-200
          bg-white
          p-4
          shadow-sm
        ">

          <div className="
            relative
            max-w-md
          ">

            <Search className="
              absolute
              left-3
              top-1/2
              h-4
              w-4
              -translate-y-1/2
              text-slate-400
            " />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search medicine or batch..."
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                py-2.5
                pl-10
                pr-4
                text-sm
                outline-none
                focus:border-emerald-500
                focus:ring-2
                focus:ring-emerald-100
              "
            />

          </div>

        </div>


        {/* ERROR */}

        {error && (
          <div className="
            mb-6
            rounded-xl
            border
            border-red-200
            bg-red-50
            p-4
            text-sm
            text-red-700
          ">
            Failed to load inventory.
            Please refresh and try again.
          </div>
        )}
<div className="
  mb-6
  grid
  gap-4
  sm:grid-cols-2
">

  {/* LOW STOCK */}

  <div className="
    rounded-2xl
    border
    border-amber-200
    bg-amber-50
    p-5
  ">

    <div className="
      flex
      items-center
      justify-between
    ">

      <div>

        <p className="
          text-sm
          font-semibold
          text-amber-800
        ">
          Low Stock
        </p>

        <p className="
          mt-2
          text-3xl
          font-bold
          text-amber-900
        ">
          {alertLoading ? '—' : lowStock.length}
        </p>

        <p className="
          mt-1
          text-xs
          text-amber-700
        ">
          Batches need restocking
        </p>

      </div>

      <AlertTriangle className="
        h-8
        w-8
        text-amber-600
      " />

    </div>

  </div>


  {/* EXPIRING */}

  <div className="
    rounded-2xl
    border
    border-red-200
    bg-red-50
    p-5
  ">

    <div className="
      flex
      items-center
      justify-between
    ">

      <div>

        <p className="
          text-sm
          font-semibold
          text-red-800
        ">
          Expiring Soon
        </p>

        <p className="
          mt-2
          text-3xl
          font-bold
          text-red-900
        ">
          {alertLoading ? '—' : expiring.length}
        </p>

        <p className="
          mt-1
          text-xs
          text-red-700
        ">
          Batches approaching expiry
        </p>

      </div>

      <CalendarClock className="
        h-8
        w-8
        text-red-600
      " />

    </div>

  </div>

</div>

        {/* TABLE */}

        <div className="
          overflow-hidden
          rounded-2xl
          border
          border-slate-200
          bg-white
          shadow-sm
        ">

          <div className="
            border-b
            border-slate-200
            px-6
            py-4
          ">

            <h2 className="
              font-bold
              text-slate-900
            ">
              Current Stock
            </h2>

            <p className="
              mt-1
              text-xs
              text-slate-500
            ">
              {filteredBatches.length} batch
              {filteredBatches.length !== 1 ? 'es' : ''}
            </p>

          </div>
<div className="
  mt-8
  overflow-hidden
  rounded-2xl
  border
  border-slate-200
  bg-white
  shadow-sm
">

  <div className="
    border-b
    border-slate-200
    px-6
    py-4
  ">

    <h2 className="
      font-bold
      text-slate-900
    ">
      Stock History
    </h2>

    <p className="
      mt-1
      text-xs
      text-slate-500
    ">
      Recent inventory movements
    </p>

  </div>


  {historyLoading ? (

    <div className="
      p-8
      text-center
      text-sm
      text-slate-500
    ">
      Loading stock history...
    </div>

  ) : transactions.length === 0 ? (

    <div className="
      p-8
      text-center
      text-sm
      text-slate-500
    ">
      No stock transactions found.
    </div>

  ) : (

    <div className="overflow-x-auto">

      <table className="
        min-w-full
        text-sm
      ">

        <thead className="
          border-b
          border-slate-200
          bg-slate-50
        ">

          <tr>

            <th className="px-6 py-3 text-left font-semibold text-slate-600">
              Product
            </th>

            <th className="px-6 py-3 text-left font-semibold text-slate-600">
              Batch
            </th>

            <th className="px-6 py-3 text-left font-semibold text-slate-600">
              Type
            </th>

            <th className="px-6 py-3 text-right font-semibold text-slate-600">
              Quantity
            </th>

            <th className="px-6 py-3 text-left font-semibold text-slate-600">
              Reference
            </th>

            <th className="px-6 py-3 text-left font-semibold text-slate-600">
              Date
            </th>

          </tr>

        </thead>


        <tbody className="
          divide-y
          divide-slate-100
        ">

          {transactions.map((transaction) => (

            <tr
              key={transaction.id}
              className="hover:bg-slate-50"
            >

              <td className="
                px-6
                py-4
                font-semibold
                text-slate-900
              ">
                {transaction.product_name || '-'}
              </td>

              <td className="
                px-6
                py-4
                text-slate-600
              ">
                {transaction.batch_number || '-'}
              </td>

              <td className="px-6 py-4">

                <TransactionType
                  type={transaction.transaction_type}
                />

              </td>

              <td className="
                px-6
                py-4
                text-right
                font-semibold
              ">

                <span
                  className={
                    transaction.quantity >= 0
                      ? 'text-emerald-600'
                      : 'text-red-600'
                  }
                >
                  {transaction.quantity >= 0 ? '+' : ''}
                  {transaction.quantity}
                </span>

              </td>

              <td className="
                px-6
                py-4
                text-slate-500
              ">
                {transaction.reference || '-'}
              </td>

              <td className="
                px-6
                py-4
                text-slate-500
              ">
                {transaction.created_at
                  ? new Date(
                      transaction.created_at
                    ).toLocaleString()
                  : '-'}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )}

</div>

          {loading ? (

            <div className="
              p-10
              text-center
              text-sm
              text-slate-500
            ">
              Loading inventory...
            </div>

          ) : filteredBatches.length === 0 ? (

            <div className="
              p-10
              text-center
            ">

              <Boxes className="
                mx-auto
                h-10
                w-10
                text-slate-300
              " />

              <p className="
                mt-3
                font-semibold
                text-slate-700
              ">
                No inventory found
              </p>

              <p className="
                mt-1
                text-sm
                text-slate-400
              ">
                Add a product batch to start managing stock.
              </p>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="
                min-w-full
                text-sm
              ">

                <thead className="
                  border-b
                  border-slate-200
                  bg-slate-50
                ">

                  <tr>

                    <th className="px-6 py-3 text-left font-semibold text-slate-600">
                      Product
                    </th>

                    <th className="px-6 py-3 text-left font-semibold text-slate-600">
                      Batch
                    </th>

                    <th className="px-6 py-3 text-left font-semibold text-slate-600">
                      Expiry
                    </th>

                    <th className="px-6 py-3 text-right font-semibold text-slate-600">
                      MRP
                    </th>

                    <th className="px-6 py-3 text-right font-semibold text-slate-600">
                      Quantity
                    </th>

                    <th className="px-6 py-3 text-center font-semibold text-slate-600">
                      Status
                    </th>

                  </tr>

                </thead>


                <tbody className="
                  divide-y
                  divide-slate-100
                ">

                  {filteredBatches.map((batch) => (

                    <tr
                      key={batch.id}
                      className="hover:bg-slate-50"
                    >

                      <td className="
                        px-6
                        py-4
                        font-semibold
                        text-slate-900
                      ">
                        {batch.product_name || '-'}
                      </td>

                      <td className="
                        px-6
                        py-4
                        text-slate-600
                      ">
                        {batch.batch_number}
                      </td>

                      <td className="
                        px-6
                        py-4
                        text-slate-600
                      ">
                        {batch.expiry_date || '-'}
                      </td>

                      <td className="
                        px-6
                        py-4
                        text-right
                        font-medium
                        text-slate-900
                      ">
                        ₹{batch.mrp}
                      </td>

                      <td className="
                        px-6
                        py-4
                        text-right
                        font-semibold
                        text-slate-900
                      ">
                        {batch.quantity}
                      </td>

                      <td className="
                        px-6
                        py-4
                        text-center
                      ">

                        {batch.quantity === 0 ? (

                          <span className="
                            inline-flex
                            rounded-full
                            bg-red-50
                            px-3
                            py-1
                            text-xs
                            font-semibold
                            text-red-700
                          ">
                            Out of Stock
                          </span>

                        ) : batch.is_low_stock ? (

                          <span className="
                            inline-flex
                            items-center
                            gap-1
                            rounded-full
                            bg-amber-50
                            px-3
                            py-1
                            text-xs
                            font-semibold
                            text-amber-700
                          ">
                            <AlertTriangle className="h-3 w-3" />
                            Low Stock
                          </span>

                        ) : (

                          <span className="
                            rounded-full
                            bg-emerald-50
                            px-3
                            py-1
                            text-xs
                            font-semibold
                            text-emerald-700
                          ">
                            In Stock
                          </span>

                        )}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </main>

    </div>
  )
}

function TransactionType({ type }) {
  const labels = {
    purchase: 'Purchase',
    sale: 'Sale',
    sale_return: 'Sale Return',
    purchase_return: 'Purchase Return',
    adjustment: 'Adjustment',
    expired: 'Expired',
    damaged: 'Damaged',
  }

  const styles = {
    purchase: 'bg-emerald-50 text-emerald-700',
    sale: 'bg-blue-50 text-blue-700',
    sale_return: 'bg-violet-50 text-violet-700',
    purchase_return: 'bg-orange-50 text-orange-700',
    adjustment: 'bg-amber-50 text-amber-700',
    expired: 'bg-red-50 text-red-700',
    damaged: 'bg-red-50 text-red-700',
  }

  return (
    <span
      className={`
        inline-flex
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        ${styles[type] || 'bg-slate-50 text-slate-700'}
      `}
    >
      {labels[type] || type}
    </span>
  )
}