import { getCatalogPrice } from '../../utils/catalogPrice'
import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchProduct } from '../../services/api'
import { useCart } from '../../contexts/CartContext'

export default function ProductDetail() {
  const { id } = useParams()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [selectedBatchId, setSelectedBatchId] = useState(null)

  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true

    async function load() {
      try {
        const res = await fetchProduct(id)

        if (mounted) {
          setProduct(res.data)
        }
      } catch (error) {
        console.error('Failed to load product:', error)
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      mounted = false
    }
  }, [id])

  /*
   * Only use batches that:
   * 1. Are active
   * 2. Have stock
   * 3. Are not expired
   */
  const availableBatches = useMemo(() => {
    if (!product?.batches) {
      return []
    }

    return product.batches
      .filter((batch) => {
        const quantity = Number(batch.quantity) || 0

        return (
          quantity > 0 &&
          !batch.is_expired
        )
      })
      .sort((a, b) => {
        if (!a.expiry_date) return 1
        if (!b.expiry_date) return -1

        return (
          new Date(a.expiry_date) -
          new Date(b.expiry_date)
        )
      })
  }, [product])

  /*
   * FEFO:
   * First Expiry, First Out.
   *
   * Automatically select the batch
   * that expires first.
   */
  useEffect(() => {
    if (
      availableBatches.length > 0 &&
      selectedBatchId === null
    ) {
      setSelectedBatchId(availableBatches[0].id)
    }
  }, [availableBatches, selectedBatchId])

  const selectedBatch = useMemo(() => {
    return availableBatches.find(
      (batch) => batch.id === selectedBatchId
    )
  }, [availableBatches, selectedBatchId])

  const outOfStock = availableBatches.length === 0

  const maxQuantity = selectedBatch
    ? Number(selectedBatch.quantity) || 0
    : 0

  const handleQuantityChange = (event) => {
    let value = Number(event.target.value)

    if (!Number.isFinite(value) || value < 1) {
      value = 1
    }

    if (selectedBatch && value > maxQuantity) {
      value = maxQuantity
    }

    setQty(value)
  }

  const add = () => {
    if (!selectedBatch) {
      return
    }

    const normalizedQty = Math.min(
      Math.max(1, Number(qty) || 1),
      maxQuantity
    )

    /*
     * IMPORTANT:
     * Store batch_id with the cart item.
     */
    addToCart(
      product,
      normalizedQty,
      selectedBatch
    )

    navigate('/cart')
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        Loading...
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        Product not found
      </div>
    )
  }

  const productImage = product.image || null

  const catalogPrice = getCatalogPrice(product)

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <div className="flex gap-6">

        {/* Product Image */}
        <div className="w-48 h-48 bg-gray-100 flex items-center justify-center overflow-hidden rounded">
          {productImage ? (
            <img
              src={productImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-400">
              No image
            </span>
          )}
        </div>

        {/* Product Information */}
        <div className="flex-1">

          <h1 className="text-2xl font-semibold">
            {product.name}
          </h1>

          {product.brand && (
            <p className="text-gray-500 mt-1">
              {product.brand}
            </p>
          )}

          <p className="text-gray-600 my-2">
            {product.description}
          </p>

          {product.requires_prescription && (
            <div className="mt-2 text-sm text-orange-600">
              Prescription required
            </div>
          )}

          {/* No stock */}
          {outOfStock ? (
            <div className="mt-6">
              <div className="text-red-600 font-semibold">
                Out of stock
              </div>

              <p className="text-sm text-gray-500 mt-1">
                {catalogPrice.label}: ₹{catalogPrice.amount.toFixed(2)}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Final price will be confirmed when stock is available.
              </p>
            </div>
          ) : (
            <>
              {/* Batch Selection */}
              <div className="mt-5">
                <label className="block text-sm font-medium mb-2">
                  Select Batch
                </label>

                <select
                  value={selectedBatchId || ''}
                  onChange={(event) => {
                    const batchId = Number(event.target.value)

                    setSelectedBatchId(batchId)
                    setQty(1)
                  }}
                  className="w-full p-2 border rounded"
                >
                  {availableBatches.map((batch) => (
                    <option
                      key={batch.id}
                      value={batch.id}
                    >
                      {batch.batch_number}
                      {batch.expiry_date
                        ? ` — Exp: ${batch.expiry_date}`
                        : ''}
                      {` — Stock: ${batch.quantity}`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Selected Batch Information */}
              {selectedBatch && (
                <div className="mt-4 p-4 bg-gray-50 rounded">

                  <div className="text-sm">
                    <span className="font-medium">
                      Batch:
                    </span>{' '}
                    {selectedBatch.batch_number}
                  </div>

                  {selectedBatch.expiry_date && (
                    <div className="text-sm mt-1">
                      <span className="font-medium">
                        Expiry:
                      </span>{' '}
                      {selectedBatch.expiry_date}
                    </div>
                  )}

                  <div className="text-sm mt-1">
                    <span className="font-medium">
                      MRP:
                    </span>{' '}
                    ₹{selectedBatch.mrp}
                  </div>

                  <div className="text-xl font-bold text-green-600 mt-2">
                    ₹{selectedBatch.selling_price}
                  </div>

                  <div className="text-sm text-gray-500 mt-1">
                    Available stock:{' '}
                    {selectedBatch.quantity}
                  </div>

                  {selectedBatch.is_low_stock && (
                    <div className="text-sm text-orange-600 mt-1">
                      Low stock
                    </div>
                  )}

                </div>
              )}

              {/* Quantity + Cart */}
              <div className="mt-5 flex items-center gap-2">

                <input
                  type="number"
                  min="1"
                  max={maxQuantity}
                  value={qty}
                  onChange={handleQuantityChange}
                  className="w-24 p-2 border rounded"
                />

                <button
                  onClick={add}
                  disabled={!selectedBatch}
                  className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
                >
                  Add to cart
                </button>

              </div>
            </>
          )}

        </div>
      </div>
    </div>
  )
}
