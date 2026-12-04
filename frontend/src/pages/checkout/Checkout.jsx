import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, ShoppingBag } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import { createOrder } from '../../services/api'


export default function Checkout() {
  const {
    items,
    total,
    clearCart,
  } = useCart()

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [placedOrder, setPlacedOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')


  const placeOrder = async () => {
    if (loading || !items.length) return
    setError('')
    if (!customerName.trim() || !customerPhone.trim() || !deliveryAddress.trim()) {
      setError('Enter your name, phone number, and delivery address.')
      return
    }

    setLoading(true)
    try {
      const { data } = await createOrder({
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        delivery_address: deliveryAddress.trim(),
        payment_method: 'cod',
        items: items.map(({ product, batch, qty }) => ({
          product_id: product.id,
          batch_id: batch.id,
          quantity: qty,
        })),
      })
      clearCart()
      setPlacedOrder(data)
    } catch (error) {
      const data = error.response?.data
      setError(data?.detail || data?.items || data?.customer_phone?.[0] || 'Could not place your order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (placedOrder) {
    return (
      <div className="site-container flow-page">
        <div className="store-empty" role="status">
          <CheckCircle2 className="text-emerald-600" size={36} aria-hidden="true" />
          <h1>Order #{placedOrder.id} placed</h1>
          <p>Pay ₹{Number(placedOrder.total_amount).toFixed(2)} in cash on delivery.</p>
          <Link className="button-primary" to="/products">Continue shopping</Link>
        </div>
      </div>
    )
  }

  if (!items.length) {
    return (
      <div className="site-container flow-page">
        <div className="store-empty">
          <ShoppingBag size={28} aria-hidden="true" />
          <h1>Your cart is empty</h1>
          <Link className="button-primary" to="/products">Browse products</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="site-container flow-page">
      <Link className="text-button flow-back" to="/cart"><ArrowLeft size={17} /> Back to cart</Link>
      <h1 className="flow-title">Checkout</h1>
      <form className="flow-grid" onSubmit={event => { event.preventDefault(); placeOrder() }}>
        <section className="surface-card flow-stack" aria-labelledby="delivery-heading">
          <h2 id="delivery-heading">Delivery details</h2>
          <label className="store-field">
            Full name
            <input required autoComplete="name" maxLength={255} value={customerName} onChange={event => setCustomerName(event.target.value)} />
          </label>
          <label className="store-field">
            Phone number
            <input required type="tel" autoComplete="tel" maxLength={20} value={customerPhone} onChange={event => setCustomerPhone(event.target.value)} />
          </label>
          <label className="store-field">
            Delivery address
            <textarea required autoComplete="street-address" rows={4} maxLength={500} value={deliveryAddress} onChange={event => setDeliveryAddress(event.target.value)} />
          </label>
        </section>
        <aside className="surface-card flow-summary">
          <h2>Order summary</h2>
          <ul>
            {items.map(({ product, batch, qty }) => (
              <li className="flow-line" key={batch.id}>
                <span>{product.name} <small>×{qty}</small></span>
                <strong>₹{(Number(batch.selling_price) * qty).toFixed(2)}</strong>
              </li>
            ))}
          </ul>
          <p className="flow-total"><span>Due on delivery</span><span>₹{total.toFixed(2)}</span></p>
          {error && <p className="action-error mt-3" role="alert">{error}</p>}
          <button className="button-primary mt-4 w-full" type="submit" disabled={loading}>
            {loading ? 'Placing order…' : 'Place COD order'}
          </button>
        </aside>
      </form>
    </div>
  )
}
