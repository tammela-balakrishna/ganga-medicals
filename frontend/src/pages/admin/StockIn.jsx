import React, { useEffect, useState } from 'react'
import { X, PackagePlus } from 'lucide-react'
import {
  fetchProducts,
  createInventoryBatch,
} from '../../services/api'


export default function StockIn({ onClose, onSuccess }) {
  const [products, setProducts] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  const [form, setForm] = useState({
    product: '',
    batch_number: '',
    manufacturing_date: '',
    expiry_date: '',
    purchase_price: '',
    mrp: '',
    selling_price: '',
    quantity: '',
    low_stock_threshold: 10,
    is_active: true,
  })


  useEffect(() => {
    loadProducts()
  }, [])


  const loadProducts = async () => {
    try {
      setLoadingProducts(true)

      const response = await fetchProducts()

      setProducts(response.data?.results || response.data || [])
    } catch (err) {
      console.error(err)
      setError('Failed to load products.')
    } finally {
      setLoadingProducts(false)
    }
  }


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }


  const handleSubmit = async (e) => {
    e.preventDefault()

    setError(null)

    if (!form.product) {
      setError('Please select a product.')
      return
    }

    if (!form.batch_number.trim()) {
      setError('Batch number is required.')
      return
    }

    if (!form.quantity || Number(form.quantity) <= 0) {
      setError('Quantity must be greater than zero.')
      return
    }

    try {
      setSaving(true)

      await createInventoryBatch({
        product: Number(form.product),
        batch_number: form.batch_number.trim(),
        manufacturing_date:
          form.manufacturing_date || null,
        expiry_date:
          form.expiry_date || null,
        purchase_price: Number(form.purchase_price),
        mrp: Number(form.mrp),
        selling_price: Number(form.selling_price),
        quantity: Number(form.quantity),
        low_stock_threshold:
          Number(form.low_stock_threshold),
        is_active: form.is_active,
      })

      onSuccess?.()
      onClose?.()

    } catch (err) {
      console.error(err)

      const data = err.response?.data

      if (data && typeof data === 'object') {
        setError(
          Object.values(data)
            .flat()
            .join(' ')
        )
      } else {
        setError('Failed to add stock.')
      }

    } finally {
      setSaving(false)
    }
  }


  return (
    <div className="
      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      bg-slate-900/50
      p-4
    ">

      <div className="
        max-h-[90vh]
        w-full
        max-w-2xl
        overflow-y-auto
        rounded-2xl
        bg-white
        shadow-2xl
      ">

        {/* HEADER */}

        <div className="
          flex
          items-center
          justify-between
          border-b
          border-slate-200
          px-6
          py-5
        ">

          <div className="flex items-center gap-3">

            <div className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-emerald-50
            ">
              <PackagePlus className="
                h-5
                w-5
                text-emerald-600
              " />
            </div>

            <div>

              <h2 className="
                font-bold
                text-slate-900
              ">
                Stock In
              </h2>

              <p className="
                text-xs
                text-slate-500
              ">
                Add a new medicine batch
              </p>

            </div>

          </div>


          <button
            type="button"
            onClick={onClose}
            className="
              rounded-lg
              p-2
              text-slate-400
              hover:bg-slate-100
              hover:text-slate-700
            "
          >
            <X className="h-5 w-5" />
          </button>

        </div>


        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="p-6"
        >

          {error && (
            <div className="
              mb-5
              rounded-xl
              border
              border-red-200
              bg-red-50
              p-4
              text-sm
              text-red-700
            ">
              {error}
            </div>
          )}


          {/* PRODUCT */}

          <div className="mb-5">

            <label className="
              mb-2
              block
              text-sm
              font-semibold
              text-slate-700
            ">
              Product *
            </label>

            <select
              name="product"
              value={form.product}
              onChange={handleChange}
              disabled={loadingProducts}
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                text-sm
                outline-none
                focus:border-emerald-500
                focus:ring-2
                focus:ring-emerald-100
              "
            >

              <option value="">
                {loadingProducts
                  ? 'Loading products...'
                  : 'Select product'}
              </option>

              {products.map((product) => (
                <option
                  key={product.id}
                  value={product.id}
                >
                  {product.name}
                </option>
              ))}

            </select>

          </div>


          {/* BATCH */}

          <div className="
            mb-5
            grid
            gap-5
            sm:grid-cols-2
          ">

            <FormField
              label="Batch Number *"
              name="batch_number"
              value={form.batch_number}
              onChange={handleChange}
              placeholder="e.g. ABC123"
            />

            <FormField
              label="Quantity *"
              name="quantity"
              type="number"
              min="1"
              value={form.quantity}
              onChange={handleChange}
              placeholder="e.g. 100"
            />

          </div>


          {/* DATES */}

          <div className="
            mb-5
            grid
            gap-5
            sm:grid-cols-2
          ">

            <FormField
              label="Manufacturing Date"
              name="manufacturing_date"
              type="date"
              value={form.manufacturing_date}
              onChange={handleChange}
            />

            <FormField
              label="Expiry Date"
              name="expiry_date"
              type="date"
              value={form.expiry_date}
              onChange={handleChange}
            />

          </div>


          {/* PRICES */}

          <div className="
            mb-5
            grid
            gap-5
            sm:grid-cols-3
          ">

            <FormField
              label="Purchase Price"
              name="purchase_price"
              type="number"
              min="0"
              step="0.01"
              value={form.purchase_price}
              onChange={handleChange}
              placeholder="₹0.00"
            />

            <FormField
              label="MRP"
              name="mrp"
              type="number"
              min="0"
              step="0.01"
              value={form.mrp}
              onChange={handleChange}
              placeholder="₹0.00"
            />

            <FormField
              label="Selling Price"
              name="selling_price"
              type="number"
              min="0"
              step="0.01"
              value={form.selling_price}
              onChange={handleChange}
              placeholder="₹0.00"
            />

          </div>


          {/* LOW STOCK */}

          <div className="mb-5">

            <FormField
              label="Low Stock Threshold"
              name="low_stock_threshold"
              type="number"
              min="0"
              value={form.low_stock_threshold}
              onChange={handleChange}
              placeholder="10"
            />

          </div>


          {/* ACTIVE */}

          <label className="
            mb-6
            flex
            items-center
            gap-3
            text-sm
            font-medium
            text-slate-700
          ">

            <input
              type="checkbox"
              name="is_active"
              checked={form.is_active}
              onChange={handleChange}
              className="
                h-4
                w-4
                rounded
                border-slate-300
                text-emerald-600
              "
            />

            Active batch

          </label>


          {/* ACTIONS */}

          <div className="
            flex
            justify-end
            gap-3
            border-t
            border-slate-100
            pt-5
          ">

            <button
              type="button"
              onClick={onClose}
              className="
                rounded-xl
                border
                border-slate-200
                px-5
                py-2.5
                text-sm
                font-semibold
                text-slate-700
                hover:bg-slate-50
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="
                rounded-xl
                bg-emerald-600
                px-5
                py-2.5
                text-sm
                font-semibold
                text-white
                hover:bg-emerald-700
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {saving ? 'Saving...' : 'Add Stock'}
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}


function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  min,
  step,
}) {
  return (
    <div>

      <label className="
        mb-2
        block
        text-sm
        font-semibold
        text-slate-700
      ">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        step={step}
        className="
          w-full
          rounded-xl
          border
          border-slate-200
          px-4
          py-3
          text-sm
          outline-none
          focus:border-emerald-500
          focus:ring-2
          focus:ring-emerald-100
        "
      />
{showStockIn && (
  <StockIn
    onClose={() => setShowStockIn(false)}
    onSuccess={loadInventory}
  />
)}
    </div>
  )
}