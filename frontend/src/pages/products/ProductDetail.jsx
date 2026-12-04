import React, { useEffect, useState } from 'react'
import { ArrowLeft, Package, ShoppingBag } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getCatalogPrice } from '../../utils/catalogPrice'
import { fetchProduct } from '../../services/api'
import { useCart } from '../../contexts/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  return <CatalogProduct key={id} id={id} />
}

function CatalogProduct({ id }) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [imageFailed, setImageFailed] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [selectedBatchId, setSelectedBatchId] = useState(null)
  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    let current = true
    fetchProduct(id)
      .then(({ data }) => { if (current) setProduct(data) })
      .catch(() => { if (current) setProduct(null) })
      .finally(() => { if (current) setLoading(false) })
    return () => { current = false }
  }, [id])

  if (loading || !product) {
    return (
      <div className="site-container flow-page">
        <div className="store-empty" aria-live="polite">
          <h1>{loading ? 'Loading product…' : 'Product unavailable'}</h1>
          {!loading && <Link className="button-secondary" to="/products">Browse catalog</Link>}
        </div>
      </div>
    )
  }

  const batches = (product.batches || [])
    .filter(batch => batch.quantity > 0 && !batch.is_expired)
    .sort((a, b) => (a.expiry_date || '9999').localeCompare(b.expiry_date || '9999'))
  const batch = batches.find(item => item.id === selectedBatchId) || batches[0]
  const catalogPrice = getCatalogPrice(product)
  const price = batch ? Number(batch.selling_price) : catalogPrice.amount

  return (
    <div className="site-container flow-page">
      <Link className="text-button flow-back" to="/products"><ArrowLeft size={17} /> Back to catalog</Link>
      <div className="surface-card detail-grid">
        <div className="detail-image">
          {product.image && !imageFailed ? (
            <img src={product.image} alt={product.name} onError={() => setImageFailed(true)} />
          ) : <Package size={62} strokeWidth={1.3} aria-hidden="true" />}
        </div>
        <div className="flow-stack">
          <div>
            {product.brand && <p className="product-meta">{product.brand}</p>}
            <h1 className="flow-title !mb-2">{product.name}</h1>
            {product.description && <p className="text-slate-600">{product.description}</p>}
            {product.requires_prescription && <p className="product-prescription mt-2">Prescription required</p>}
          </div>
          <div>
            <p className="product-meta">{batch ? 'Price' : catalogPrice.label}</p>
            <p className="detail-price">₹{price.toFixed(2)}</p>
            {batch && <p className="product-meta">MRP ₹{Number(batch.mrp).toFixed(2)}</p>}
          </div>
          {batch ? (
            <>
              <label className="store-field">
                Batch
                <select value={batch.id} onChange={event => {
                  setSelectedBatchId(Number(event.target.value))
                  setQuantity(1)
                }}>
                  {batches.map(item => (
                    <option key={item.id} value={item.id}>
                      {item.batch_number} · {item.quantity} available{item.expiry_date ? ` · Expires ${item.expiry_date}` : ''}
                    </option>
                  ))}
                </select>
              </label>
              <form className="detail-actions" onSubmit={event => {
                event.preventDefault()
                addToCart(product, Math.min(batch.quantity, Number(quantity) || 1), batch)
                navigate('/cart')
              }}>
                <label className="store-field w-24">
                  Quantity
                  <input type="number" min="1" max={batch.quantity} value={quantity} required onChange={event => setQuantity(event.target.value)} />
                </label>
                <button className="button-primary" type="submit"><ShoppingBag size={18} /> Add to cart</button>
              </form>
            </>
          ) : (
            <div>
              <p className="stock-unavailable">Out of stock</p>
              <p className="product-meta">Final price will be confirmed when stock is available.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
