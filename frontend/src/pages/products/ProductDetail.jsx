import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchProduct } from '../../services/api'
import { useCart } from '../../contexts/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true

    async function load() {
      try {
        const res = await fetchProduct(id)
        if (mounted) setProduct(res.data)
      } catch (e) {
        console.error(e)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    load()
    return () => {
      mounted = false
    }
  }, [id])

  if (loading) return <div>Loading...</div>
  if (!product) return <div>Product not found</div>

  const productImage = product.image || product.image_url || null
  const outOfStock = Number(product.stock) <= 0

  const add = () => {
    const normalizedQty = Math.max(1, Number(qty) || 1)
    addToCart(product, normalizedQty)
    navigate('/cart')
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
      <div className="flex gap-6">
        <div className="w-48 h-48 bg-gray-100 flex items-center justify-center overflow-hidden rounded">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-gray-400"></span>
          )}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <p className="text-gray-600 my-2">{product.description}</p>
          <div className="text-green-600 text-xl font-bold">Rs. {product.price}</div>
          <div className="mt-2 text-sm text-gray-500">Stock: {product.stock}</div>
          {product.requires_prescription ? (
            <div className="mt-1 text-sm text-orange-600">Prescription required</div>
          ) : null}
          <div className="mt-4 flex items-center gap-2">
            <input
              type="number"
              min="1"
              max={Math.max(1, Number(product.stock) || 1)}
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="w-24 p-2 border rounded"
              disabled={outOfStock}
            />
            <button
              onClick={add}
              disabled={outOfStock}
              className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
            >
              {outOfStock ? 'Out of stock' : 'Add to cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
