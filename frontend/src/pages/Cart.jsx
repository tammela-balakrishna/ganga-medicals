import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Minus, Package, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../contexts/CartContext'

export default function CartPage() {
  const { items, updateQty, removeItem, total } = useCart()
  return (
    <div className="site-container flow-page">
      <Link className="text-button flow-back" to="/products"><ArrowLeft size={17} /> Continue shopping</Link>
      <h1 className="flow-title">Your cart</h1>
      {items.length ? (
        <div className="flow-grid">
          <section className="surface-card" aria-label="Cart items">
            {items.map(({ product, batch, qty }) => (
              <div className="cart-item" key={batch.id}>
                <div className="cart-thumbnail">
                  {product.image ? <img src={product.image} alt="" /> : <Package size={25} aria-hidden="true" />}
                </div>
                <div className="cart-item-info">
                  <Link className="font-bold" to={`/products/${product.id}`}>{product.name}</Link>
                  <p className="product-meta">Batch {batch.batch_number} · ₹{Number(batch.selling_price).toFixed(2)} each</p>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-control">
                    <button className="icon-button" type="button" disabled={qty <= 1} aria-label={`Decrease ${product.name} quantity`} onClick={() => updateQty(batch.id, qty - 1)}><Minus size={15} /></button>
                    <span aria-label="Quantity">{qty}</span>
                    <button className="icon-button" type="button" disabled={qty >= batch.quantity} aria-label={`Increase ${product.name} quantity`} onClick={() => updateQty(batch.id, qty + 1)}><Plus size={15} /></button>
                  </div>
                  <strong>₹{(Number(batch.selling_price) * qty).toFixed(2)}</strong>
                  <button className="icon-button" type="button" aria-label={`Remove ${product.name}`} onClick={() => removeItem(batch.id)}><Trash2 size={17} /></button>
                </div>
              </div>
            ))}
          </section>
          <aside className="surface-card flow-summary">
            <h2>Order summary</h2>
            <p className="text-sm text-slate-600">Cash on Delivery</p>
            <p className="flow-total"><span>Total</span><span>₹{total.toFixed(2)}</span></p>
            <Link className="button-primary mt-4 w-full" to="/checkout">Checkout <ArrowRight size={17} /></Link>
          </aside>
        </div>
      ) : (
        <div className="store-empty">
          <ShoppingBag size={28} aria-hidden="true" />
          <h3>Your cart is empty</h3>
          <Link className="button-primary" to="/products">Browse products</Link>
        </div>
      )}
    </div>
  )
}
