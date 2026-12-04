import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  ShieldCheck,
  Truck,
} from 'lucide-react'

import { useCart } from '../contexts/CartContext'

export default function CartPage() {
  const {
    items,
    updateQty,
    removeItem,
    total,
  } = useCart()

  const navigate = useNavigate()

  const increaseQty = (item) => {
    updateQty(
      item.batch.id,
      item.qty + 1
    )
  }

  const decreaseQty = (item) => {
    if (item.qty <= 1) {
      return
    }

    updateQty(
      item.batch.id,
      item.qty - 1
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* =========================================
          HEADER
      ========================================== */}

      <header className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">

          <div className="flex items-center justify-between">

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Shopping Cart
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Review your products before checkout
              </p>
            </div>

            <Link
              to="/products"
              className="
                hidden sm:flex
                items-center gap-2
                rounded-xl
                border border-slate-200
                bg-white
                px-4 py-2.5
                text-sm font-semibold
                text-slate-700
                transition
                hover:border-emerald-200
                hover:bg-emerald-50
                hover:text-emerald-700
              "
            >
              <ArrowLeft className="h-4 w-4" />

              Continue Shopping
            </Link>

          </div>

        </div>

      </header>


      {/* =========================================
          MAIN
      ========================================== */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {items.length === 0 ? (

          /* =====================================
             EMPTY CART
          ====================================== */

          <div className="
            flex
            min-h-[500px]
            items-center
            justify-center
          ">

            <div className="w-full max-w-md text-center">

              <div className="
                mx-auto
                flex
                h-24
                w-24
                items-center
                justify-center
                rounded-full
                bg-emerald-50
              ">

                <ShoppingBag
                  className="h-10 w-10 text-emerald-600"
                />

              </div>

              <h2 className="
                mt-6
                text-2xl
                font-bold
                text-slate-900
              ">
                Your cart is empty
              </h2>

              <p className="
                mt-2
                text-sm
                leading-relaxed
                text-slate-500
              ">
                You haven't added any products yet.
                Browse our products and add something to your cart.
              </p>

              <Link
                to="/products"
                className="
                  mt-7
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-emerald-600
                  px-6
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-emerald-600/20
                  transition
                  hover:bg-emerald-700
                "
              >
                Browse Products

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

          </div>

        ) : (

          <div className="
            grid
            gap-8
            lg:grid-cols-[1fr_380px]
          ">

            {/* =================================
                CART ITEMS
            ================================== */}

            <section>

              <div className="
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                shadow-sm
              ">

                {/* Cart header */}

                <div className="
                  border-b
                  border-slate-200
                  px-5
                  py-5
                  sm:px-6
                ">

                  <div className="flex items-center justify-between">

                    <div>

                      <h2 className="
                        font-bold
                        text-slate-900
                      ">
                        Cart Items
                      </h2>

                      <p className="
                        mt-1
                        text-sm
                        text-slate-500
                      ">
                        {items.length}{' '}
                        {items.length === 1
                          ? 'product'
                          : 'products'}
                      </p>

                    </div>

                    <div className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-xl
                      bg-emerald-50
                    ">

                      <ShoppingBag
                        className="h-5 w-5 text-emerald-600"
                      />

                    </div>

                  </div>

                </div>


                {/* Products */}

                <div className="divide-y divide-slate-100">

                  {items.map((item) => {

                    const product = item.product

                    const itemTotal =
                      Number(item.batch.selling_price) * item.qty

                    return (

                      <div
                        key={item.batch.id}
                        className="
                          p-5
                          transition
                          hover:bg-slate-50/70
                          sm:p-6
                        "
                      >

                        <div className="
                          flex
                          gap-4
                        ">

                          {/* Product Image */}

                          <div className="
                            h-24
                            w-24
                            shrink-0
                            overflow-hidden
                            rounded-xl
                            border
                            border-slate-200
                            bg-slate-50
                            sm:h-28
                            sm:w-28
                          ">

                            {product.image ? (

                              <img
                                src={product.image}
                                alt={product.name}
                                className="
                                  h-full
                                  w-full
                                  object-cover
                                "
                              />

                            ) : (

                              <div className="
                                flex
                                h-full
                                w-full
                                items-center
                                justify-center
                                text-slate-400
                              ">

                                <ShoppingBag className="h-7 w-7" />

                              </div>

                            )}

                          </div>


                          {/* Product Information */}

                          <div className="min-w-0 flex-1">

                            <div className="
                              flex
                              items-start
                              justify-between
                              gap-3
                            ">

                              <div>

                                <h3 className="
                                  font-semibold
                                  text-slate-900
                                ">
                                  {product.name}
                                </h3>

                                {product.brand && (

                                  <p className="
                                    mt-1
                                    text-xs
                                    text-slate-500
                                  ">
                                    {product.brand}
                                  </p>

                                )}

                                <p className="
                                  mt-2
                                  text-sm
                                  font-semibold
                                  text-emerald-600
                                ">
                                  ₹{item.batch.selling_price}
                                </p>

                              </div>


                              {/* Remove */}

                              <button
                                type="button"
                                onClick={() =>
                                  removeItem(item.batch.id)
                                }
                                aria-label={`Remove ${product.name}`}
                                className="
                                  rounded-lg
                                  p-2
                                  text-slate-400
                                  transition
                                  hover:bg-red-50
                                  hover:text-red-600
                                "
                              >

                                <Trash2 className="h-4 w-4" />

                              </button>

                            </div>


                            {/* Quantity + Item Total */}

                            <div className="
                              mt-4
                              flex
                              items-center
                              justify-between
                              gap-4
                            ">

                              {/* Quantity */}

                              <div className="
                                flex
                                items-center
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                              ">

                                <button
                                  type="button"
                                  onClick={() =>
                                    decreaseQty(item)
                                  }
                                  disabled={item.qty <= 1}
                                  aria-label="Decrease quantity"
                                  className="
                                    flex
                                    h-9
                                    w-9
                                    items-center
                                    justify-center
                                    rounded-l-xl
                                    text-slate-500
                                    transition
                                    hover:bg-slate-100
                                    disabled:cursor-not-allowed
                                    disabled:opacity-40
                                  "
                                >

                                  <Minus className="h-4 w-4" />

                                </button>

                                <span className="
                                  flex
                                  h-9
                                  min-w-10
                                  items-center
                                  justify-center
                                  border-x
                                  border-slate-200
                                  text-sm
                                  font-semibold
                                  text-slate-900
                                ">
                                  {item.qty}
                                </span>

                                <button
                                  type="button"
                                  onClick={() =>
                                    increaseQty(item)
                                  }
                                  aria-label="Increase quantity"
                                  className="
                                    flex
                                    h-9
                                    w-9
                                    items-center
                                    justify-center
                                    rounded-r-xl
                                    text-slate-500
                                    transition
                                    hover:bg-slate-100
                                  "
                                >

                                  <Plus className="h-4 w-4" />

                                </button>

                              </div>


                              {/* Item total */}

                              <p className="
                                text-sm
                                font-bold
                                text-slate-900
                              ">
                                ₹{itemTotal.toFixed(2)}
                              </p>

                            </div>

                          </div>

                        </div>

                      </div>

                    )

                  })}

                </div>

              </div>


              {/* Mobile continue shopping */}

              <Link
                to="/products"
                className="
                  mt-4
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  text-slate-700
                  transition
                  hover:bg-slate-50
                  sm:hidden
                "
              >

                <ArrowLeft className="h-4 w-4" />

                Continue Shopping

              </Link>

            </section>


            {/* =================================
                ORDER SUMMARY
            ================================== */}

            <aside>

              <div className="
                sticky
                top-6
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
              ">

                <h2 className="
                  text-lg
                  font-bold
                  text-slate-900
                ">
                  Order Summary
                </h2>


                {/* Price details */}

                <div className="
                  mt-6
                  space-y-4
                  text-sm
                ">

                  <div className="
                    flex
                    justify-between
                    text-slate-600
                  ">

                    <span>Subtotal</span>

                    <span>
                      ₹{Number(total).toFixed(2)}
                    </span>

                  </div>

                  <div className="
                    flex
                    justify-between
                    text-slate-600
                  ">

                    <span>Delivery</span>

                    <span className="font-semibold text-emerald-600">
                      Free
                    </span>

                  </div>

                </div>


                {/* Total */}

                <div className="
                  my-6
                  border-t
                  border-slate-200
                  pt-5
                ">

                  <div className="
                    flex
                    items-center
                    justify-between
                  ">

                    <span className="
                      font-semibold
                      text-slate-900
                    ">
                      Total
                    </span>

                    <span className="
                      text-2xl
                      font-bold
                      text-slate-900
                    ">
                      ₹{Number(total).toFixed(2)}
                    </span>

                  </div>

                </div>


                {/* Checkout */}

                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="
                    group
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-emerald-600
                    px-5
                    py-3.5
                    text-sm
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-emerald-600/20
                    transition
                    hover:bg-emerald-700
                    hover:shadow-emerald-600/30
                    focus:outline-none
                    focus:ring-4
                    focus:ring-emerald-500/20
                  "
                >

                  Proceed to Checkout

                  <ArrowRight
                    className="
                      h-4
                      w-4
                      transition-transform
                      group-hover:translate-x-1
                    "
                  />

                </button>


                {/* Benefits */}

                <div className="
                  mt-6
                  space-y-4
                  border-t
                  border-slate-100
                  pt-6
                ">

                  <div className="flex gap-3">

                    <div className="
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-lg
                      bg-emerald-50
                    ">

                      <Truck
                        className="h-4 w-4 text-emerald-600"
                      />

                    </div>

                    <div>

                      <p className="
                        text-xs
                        font-semibold
                        text-slate-800
                      ">
                        Fast Service
                      </p>

                      <p className="
                        mt-0.5
                        text-xs
                        text-slate-500
                      ">
                        Quick and reliable order processing
                      </p>

                    </div>

                  </div>


                  <div className="flex gap-3">

                    <div className="
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-lg
                      bg-emerald-50
                    ">

                      <ShieldCheck
                        className="h-4 w-4 text-emerald-600"
                      />

                    </div>

                    <div>

                      <p className="
                        text-xs
                        font-semibold
                        text-slate-800
                      ">
                        Cash on Delivery
                      </p>

                      <p className="
                        mt-0.5
                        text-xs
                        text-slate-500
                      ">
                        Pay in cash when your order arrives
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </aside>

          </div>

        )}

      </main>

    </div>
  )
}