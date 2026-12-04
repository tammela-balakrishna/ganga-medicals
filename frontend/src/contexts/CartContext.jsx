import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  function addToCart(product, qty, batch) {
    setItems(previous => {
      const existing = previous.find(item => item.batch.id === batch.id)
      if (!existing) return [...previous, { product, batch, qty: Math.min(qty, batch.quantity) }]
      return previous.map(item => item.batch.id === batch.id
        ? { product, batch, qty: Math.min(item.qty + qty, batch.quantity) }
        : item)
    })
  }

  function updateQty(batchId, qty) {
    setItems(previous => previous
      .map(item => item.batch.id === batchId
        ? { ...item, qty: Math.min(qty, item.batch.quantity) }
        : item)
      .filter(item => item.qty > 0))
  }

  function removeItem(batchId) {
    setItems(previous => previous.filter(item => item.batch.id !== batchId))
  }

  function clearCart() {
    setItems([])
  }

  const total = items.reduce((sum, item) => sum + Number(item.batch.selling_price) * item.qty, 0)

  return (
    <CartContext.Provider value={{ items, addToCart, updateQty, removeItem, clearCart, total }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}

export default CartContext
