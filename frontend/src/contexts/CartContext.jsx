import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }){
  const [items, setItems] = useState([]) // { product, qty }

  function addToCart(product, qty=1){
    setItems(prev => {
      const existing = prev.find(i=>i.product.id===product.id)
      if (existing) return prev.map(i=> i.product.id===product.id ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { product, qty }]
    })
  }
  function updateQty(productId, qty){
    setItems(prev => prev.map(i=> i.product.id===productId ? { ...i, qty } : i).filter(i=>i.qty>0))
  }
  function removeItem(productId){
    setItems(prev => prev.filter(i=> i.product.id!==productId))
  }
  function clearCart(){ setItems([]) }
  const total = items.reduce((s,i)=> s + (i.product.price * i.qty), 0)

  return (
    <CartContext.Provider value={{ items, addToCart, updateQty, removeItem, clearCart, total }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){ return useContext(CartContext) }

export default CartContext
