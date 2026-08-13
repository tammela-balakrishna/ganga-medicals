import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  LockKeyhole,
  MapPin,
  Phone,
  ShoppingBag,
  ShieldCheck,
  User,
  Truck,
  AlertCircle,
} from 'lucide-react'

import { useCart } from '../../contexts/CartContext'
import {
  createOrder,
  createRazorpayOrder,
  verifyRazorpayPayment,
} from '../../services/api'


export default function Checkout() {
  const {
    items,
    total,
    clearCart,
  } = useCart()

  const navigate = useNavigate()

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')


  const pay = async () => {
    setError('')

    if (items.length === 0) {
      setError('Your cart is empty. Please add products before checkout.')
      return
    }

    if (!import.meta.env.VITE_RAZORPAY_KEY) {
      setError(
        'Razorpay key is missing in the frontend environment.'
      )
      return
    }

    if (!window.Razorpay) {
      setError(
        'Razorpay checkout failed to load. Please refresh the page and try again.'
      )
      return
    }

    if (!customerName.trim()) {
      setError('Please enter the customer name.')
      return
    }

    if (!customerPhone.trim()) {
      setError('Please enter the customer phone number.')
      return
    }

    setLoading(true)

    try {
      /*
       * 1. Create Razorpay order on Django backend
       */

      const r = await createRazorpayOrder(total)

      const order = r.data.order

      /*
       * 2. Razorpay Checkout configuration
       */

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,

        amount: order.amount,

        currency: order.currency || 'INR',

        name: 'Ganga Medicals',

        description: 'Pharmacy order payment',

        order_id: order.id,

        prefill: {
          name: customerName,
          contact: customerPhone,
        },

        theme: {
          color: '#059669',
        },

        handler: async function (response) {
          try {

            /*
             * 3. Verify Razorpay payment
             */

            const verify = await verifyRazorpayPayment({
              razorpay_order_id:
                response.razorpay_order_id,

              razorpay_payment_id:
                response.razorpay_payment_id,

              razorpay_signature:
                response.razorpay_signature,
            })


            /*
             * 4. Payment verified
             */

            if (verify.data?.status === 'verified') {

              /*
               * 5. Create application order
               */

              await createOrder({
                customer_name:
                  customerName || undefined,

                customer_phone:
                  customerPhone || undefined,

                items: items.map((item) => ({
                  product_id: item.product.id,

                  quantity: item.qty,

                  unit_price: item.product.price,
                })),
              })


              /*
               * 6. Clear cart
               */

              clearCart()

              /*
               * 7. Success
               */

              alert(
                'Payment successful and order placed'
              )

              navigate('/products')

            } else {

              setError(
                'Payment verification failed. Please contact support if money was deducted.'
              )

            }

          } catch (e) {

            console.error(e)

            setError(
              'Payment verification error. Please contact support if money was deducted.'
            )

          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false)
          },
        },
      }


      /*
       * 8. Open Razorpay
       */

      const razorpay =
        new window.Razorpay(options)

      razorpay.on(
        'payment.failed',
        function (response) {
          console.error(
            'Razorpay payment failed:',
            response.error
          )

          setError(
            response?.error?.description ||
            'Payment failed. Please try again.'
          )

          setLoading(false)
        }
      )

      razorpay.open()

    } catch (e) {

      console.error(e)

      setError(
        e?.response?.data?.detail ||
        'Could not initiate payment. Please try again.'
      )

      setLoading(false)
    }
  }


  /*
   * Empty cart
   */

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">

        <div className="
          mx-auto
          flex
          min-h-[70vh]
          max-w-md
          items-center
          justify-center
          px-4
        ">

          <div className="
            w-full
            rounded-2xl
            border
            border-slate-200
            bg-white
            p-8
            text-center
            shadow-sm
          ">

            <div className="
              mx-auto
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-full
              bg-emerald-50
            ">

              <ShoppingBag
                className="h-9 w-9 text-emerald-600"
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
              Add some products to your cart before
              proceeding to checkout.
            </p>

            <Link
              to="/products"
              className="
                mt-6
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

      </div>
    )
  }


  return (
    <div className="min-h-screen bg-slate-50">


      {/* =========================================
          PAGE HEADER
      ========================================== */}

      <div className="
        border-b
        border-slate-200
        bg-white
      ">

        <div className="
          mx-auto
          max-w-7xl
          px-4
          py-6
          sm:px-6
          lg:px-8
        ">

          <Link
            to="/cart"
            className="
              mb-4
              inline-flex
              items-center
              gap-2
              text-sm
              font-medium
              text-slate-500
              transition
              hover:text-emerald-600
            "
          >

            <ArrowLeft className="h-4 w-4" />

            Back to Cart

          </Link>


          <div className="flex items-center gap-3">

            <div className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              bg-emerald-50
            ">

              <CreditCard
                className="h-5 w-5 text-emerald-600"
              />

            </div>

            <div>

              <h1 className="
                text-2xl
                font-bold
                tracking-tight
                text-slate-900
              ">
                Checkout
              </h1>

              <p className="
                mt-1
                text-sm
                text-slate-500
              ">
                Complete your order securely
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* =========================================
          MAIN CONTENT
      ========================================== */}

      <main className="
        mx-auto
        max-w-7xl
        px-4
        py-8
        sm:px-6
        lg:px-8
      ">

        <div className="
          grid
          gap-8
          lg:grid-cols-[1fr_400px]
        ">


          {/* =====================================
              LEFT SIDE
          ====================================== */}

          <div className="space-y-6">


            {/* Customer Information */}

            <section className="
              overflow-hidden
              rounded-2xl
              border
              border-slate-200
              bg-white
              shadow-sm
            ">

              <div className="
                border-b
                border-slate-100
                px-6
                py-5
              ">

                <div className="
                  flex
                  items-center
                  gap-3
                ">

                  <div className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-emerald-50
                  ">

                    <User
                      className="h-5 w-5 text-emerald-600"
                    />

                  </div>

                  <div>

                    <h2 className="
                      font-bold
                      text-slate-900
                    ">
                      Customer Information
                    </h2>

                    <p className="
                      mt-0.5
                      text-xs
                      text-slate-500
                    ">
                      Enter your contact details
                    </p>

                  </div>

                </div>

              </div>


              <div className="
                grid
                gap-5
                p-6
                sm:grid-cols-2
              ">


                {/* Customer Name */}

                <div>

                  <label
                    htmlFor="customerName"
                    className="
                      mb-2
                      block
                      text-sm
                      font-semibold
                      text-slate-700
                    "
                  >
                    Customer Name
                  </label>

                  <div className="relative">

                    <User
                      className="
                        absolute
                        left-4
                        top-1/2
                        h-5
                        w-5
                        -translate-y-1/2
                        text-slate-400
                      "
                    />

                    <input
                      id="customerName"
                      type="text"
                      value={customerName}
                      onChange={(e) =>
                        setCustomerName(e.target.value)
                      }
                      placeholder="Enter your name"
                      autoComplete="name"
                      className="
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        py-3.5
                        pl-12
                        pr-4
                        text-sm
                        text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-500/10
                      "
                    />

                  </div>

                </div>


                {/* Customer Phone */}

                <div>

                  <label
                    htmlFor="customerPhone"
                    className="
                      mb-2
                      block
                      text-sm
                      font-semibold
                      text-slate-700
                    "
                  >
                    Phone Number
                  </label>

                  <div className="relative">

                    <Phone
                      className="
                        absolute
                        left-4
                        top-1/2
                        h-5
                        w-5
                        -translate-y-1/2
                        text-slate-400
                      "
                    />

                    <input
                      id="customerPhone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) =>
                        setCustomerPhone(e.target.value)
                      }
                      placeholder="Enter phone number"
                      autoComplete="tel"
                      className="
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
                        py-3.5
                        pl-12
                        pr-4
                        text-sm
                        text-slate-900
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-emerald-500
                        focus:bg-white
                        focus:ring-4
                        focus:ring-emerald-500/10
                      "
                    />

                  </div>

                </div>

              </div>

            </section>


            {/* Order Items */}

            <section className="
              overflow-hidden
              rounded-2xl
              border
              border-slate-200
              bg-white
              shadow-sm
            ">

              <div className="
                flex
                items-center
                justify-between
                border-b
                border-slate-100
                px-6
                py-5
              ">

                <div>

                  <h2 className="
                    font-bold
                    text-slate-900
                  ">
                    Order Items
                  </h2>

                  <p className="
                    mt-1
                    text-xs
                    text-slate-500
                  ">
                    {items.length}{' '}
                    {items.length === 1
                      ? 'product'
                      : 'products'}
                  </p>

                </div>

                <ShoppingBag
                  className="h-5 w-5 text-slate-400"
                />

              </div>


              <div className="divide-y divide-slate-100">

                {items.map((item) => {

                  const product = item.product

                  const itemTotal =
                    Number(product.price) * item.qty

                  return (

                    <div
                      key={product.id}
                      className="
                        flex
                        gap-4
                        p-5
                        sm:p-6
                      "
                    >

                      {/* Image */}

                      <div className="
                        h-20
                        w-20
                        shrink-0
                        overflow-hidden
                        rounded-xl
                        border
                        border-slate-200
                        bg-slate-50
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
                          ">

                            <ShoppingBag
                              className="h-6 w-6 text-slate-300"
                            />

                          </div>

                        )}

                      </div>


                      {/* Product details */}

                      <div className="
                        min-w-0
                        flex-1
                      ">

                        <div className="
                          flex
                          items-start
                          justify-between
                          gap-4
                        ">

                          <div>

                            <h3 className="
                              text-sm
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
                              text-xs
                              text-slate-500
                            ">
                              Quantity: {item.qty}
                            </p>

                          </div>


                          <p className="
                            whitespace-nowrap
                            text-sm
                            font-bold
                            text-slate-900
                          ">
                            ₹{itemTotal.toFixed(2)}
                          </p>

                        </div>

                      </div>

                    </div>

                  )

                })}

              </div>

            </section>


            {/* Secure payment information */}

            <div className="
              rounded-2xl
              border
              border-emerald-100
              bg-emerald-50
              p-5
            ">

              <div className="
                flex
                gap-4
              ">

                <div className="
                  flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-white
                ">

                  <ShieldCheck
                    className="h-5 w-5 text-emerald-600"
                  />

                </div>

                <div>

                  <h3 className="
                    text-sm
                    font-semibold
                    text-emerald-900
                  ">
                    Secure Payment
                  </h3>

                  <p className="
                    mt-1
                    text-xs
                    leading-relaxed
                    text-emerald-700
                  ">
                    Your payment is securely processed through
                    Razorpay. We never store your card or payment
                    credentials.
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* =====================================
              RIGHT SIDE — SUMMARY
          ====================================== */}

          <aside>

            <div className="
              sticky
              top-24
              overflow-hidden
              rounded-2xl
              border
              border-slate-200
              bg-white
              shadow-sm
            ">


              {/* Summary header */}

              <div className="
                border-b
                border-slate-100
                bg-slate-50
                px-6
                py-5
              ">

                <h2 className="
                  text-lg
                  font-bold
                  text-slate-900
                ">
                  Order Summary
                </h2>

                <p className="
                  mt-1
                  text-xs
                  text-slate-500
                ">
                  Review your payment details
                </p>

              </div>


              <div className="p-6">


                {/* Price breakdown */}

                <div className="
                  space-y-4
                  text-sm
                ">

                  <div className="
                    flex
                    justify-between
                    text-slate-600
                  ">

                    <span>Subtotal</span>

                    <span className="font-medium text-slate-900">
                      ₹{Number(total).toFixed(2)}
                    </span>

                  </div>


                  <div className="
                    flex
                    justify-between
                    text-slate-600
                  ">

                    <span>Delivery</span>

                    <span className="
                      font-semibold
                      text-emerald-600
                    ">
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

                  <p className="
                    mt-1
                    text-right
                    text-xs
                    text-slate-400
                  ">
                    Inclusive of applicable taxes
                  </p>

                </div>


                {/* Error */}

                {error && (

                  <div
                    role="alert"
                    className="
                      mb-5
                      flex
                      gap-3
                      rounded-xl
                      border
                      border-red-200
                      bg-red-50
                      p-4
                      text-sm
                      text-red-700
                    "
                  >

                    <AlertCircle
                      className="
                        mt-0.5
                        h-5
                        w-5
                        shrink-0
                      "
                    />

                    <span>
                      {error}
                    </span>

                  </div>

                )}


                {/* Payment button */}

                <button
                  type="button"
                  onClick={pay}
                  disabled={loading}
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
                    py-4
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
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >

                  {loading ? (

                    <>
                      <span className="
                        h-5
                        w-5
                        animate-spin
                        rounded-full
                        border-2
                        border-white/30
                        border-t-white"                      
                        />

                      Processing Payment...

                    </>

                  ) : (

                    <>
                      <LockKeyhole className="h-4 w-4 "/>

                      Pay ₹{Number(total).toFixed(2)}

                      <ArrowRight
                        className="
                          h-4
                          w-4
                          transition-transform
                          group-hover:translate-x-1
                        "
                      />

                    </>

                  )}

                </button>


                {/* Razorpay */}

                <div className="
                  mt-4
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-xs
                  text-slate-400
                ">

                  <LockKeyhole className="h-3.5 w-3.5" />

                  Secure payment powered by Razorpay

                </div>


                {/* Benefits */}

                <div className="
                  mt-6
                  space-y-4
                  border-t
                  border-slate-100
                  pt-6
                ">

                  <div className="
                    flex
                    items-start
                    gap-3
                  ">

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
                        Fast Order Processing
                      </p>

                      <p className="
                        mt-0.5
                        text-xs
                        text-slate-500
                      ">
                        Your order will be processed quickly.
                      </p>

                    </div>

                  </div>


                  <div className="
                    flex
                    items-start
                    gap-3
                  ">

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

                      <CheckCircle2
                        className="h-4 w-4 text-emerald-600"
                      />

                    </div>

                    <div>

                      <p className="
                        text-xs
                        font-semibold
                        text-slate-800
                      ">
                        Verified Payment
                      </p>

                      <p className="
                        mt-0.5
                        text-xs
                        text-slate-500
                      ">
                        Payments are verified securely.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </aside>

        </div>

      </main>

    </div>
  )
}