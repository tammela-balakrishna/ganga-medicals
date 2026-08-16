import React, { useEffect, useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  CheckCircle,
  Minus,
  Plus,
  Search,
  Trash2,
} from "lucide-react"

import {
  createOrder,
  fetchInventory,
  fetchProducts,
} from "../../services/api"


export default function NewBill() {

  const navigate = useNavigate()

  const [products, setProducts] = useState([])
  const [batches, setBatches] = useState([])

  const [search, setSearch] = useState("")
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedBatch, setSelectedBatch] = useState(null)

  const [quantity, setQuantity] = useState(1)

  const [cart, setCart] = useState([])

  const [customerName, setCustomerName] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")

  const [discount, setDiscount] = useState("0")
  const [paymentMethod, setPaymentMethod] = useState("cash")

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)


  useEffect(() => {
    loadProducts()
  }, [])


  async function loadProducts() {

    try {

      const response = await fetchProducts()

      setProducts(
        response.data?.results ||
        response.data ||
        []
      )

    } catch (err) {

      console.error(err)

      setError(
        err.response?.data?.detail ||
        "Unable to load products."
      )
    }
  }


  async function selectProduct(product) {

    setSelectedProduct(product)
    setSelectedBatch(null)

    try {

      const response = await fetchInventory({
        product: product.id,
        is_active: true,
      })

      const data =
        response.data?.results ||
        response.data ||
        []

      setBatches(
        data.filter(
          batch =>
            batch.product === product.id &&
            batch.is_active &&
            batch.quantity > 0
        )
      )

    } catch (err) {

      console.error(err)

      setError("Unable to load product batches.")
    }
  }


  const filteredProducts = useMemo(() => {

    const term = search.trim().toLowerCase()

    if (!term) {
      return products.slice(0, 10)
    }

    return products
      .filter(product =>
        product.name?.toLowerCase().includes(term) ||
        product.brand?.toLowerCase().includes(term)
      )
      .slice(0, 10)

  }, [products, search])


  function addToCart() {

    if (!selectedProduct) {
      setError("Select a product.")
      return
    }

    if (!selectedBatch) {
      setError("Select a batch.")
      return
    }

    const qty = Number(quantity)

    if (!Number.isInteger(qty) || qty <= 0) {
      setError("Enter a valid quantity.")
      return
    }

    if (qty > selectedBatch.quantity) {
      setError("Quantity exceeds available stock.")
      return
    }


    const existingIndex = cart.findIndex(
      item => item.batch_id === selectedBatch.id
    )


    if (existingIndex >= 0) {

      const updated = [...cart]

      const newQuantity =
        updated[existingIndex].quantity + qty

      if (newQuantity > selectedBatch.quantity) {
        setError("Quantity exceeds available stock.")
        return
      }

      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: newQuantity,
      }

      setCart(updated)

    } else {

      setCart([
        ...cart,
        {
          product_id: selectedProduct.id,
          product_name: selectedProduct.name,
          batch_id: selectedBatch.id,
          batch_number: selectedBatch.batch_number,
          quantity: qty,
          unit_price: Number(
            selectedBatch.selling_price
          ),
          available_quantity: selectedBatch.quantity,
        },
      ])
    }


    setQuantity(1)
    setSelectedProduct(null)
    setSelectedBatch(null)
    setBatches([])
    setSearch("")
    setError("")
  }


  function removeItem(index) {

    setCart(
      cart.filter((_, i) => i !== index)
    )
  }


  function changeQuantity(index, amount) {

    const updated = [...cart]

    const item = updated[index]

    const newQuantity =
      item.quantity + amount

    if (newQuantity <= 0) {
      removeItem(index)
      return
    }

    if (newQuantity > item.available_quantity) {
      return
    }

    item.quantity = newQuantity

    setCart(updated)
  }


  const subtotal = cart.reduce(
    (sum, item) =>
      sum +
      item.quantity *
      Number(item.unit_price),
    0
  )


  const discountAmount =
    Math.max(
      0,
      Number(discount) || 0
    )


  const total = Math.max(
    0,
    subtotal - discountAmount
  )


  async function completeBill() {

    if (!cart.length) {
      setError("Add at least one item.")
      return
    }

    if (discountAmount > subtotal) {
      setError("Discount cannot exceed subtotal.")
      return
    }


    setLoading(true)
    setError("")


    try {

      const payload = {

        customer_name:
          customerName.trim() || null,

        customer_phone:
          customerPhone.trim() || null,

        payment_method: paymentMethod,

        discount:
          discountAmount.toFixed(2),

        items: cart.map(item => ({
          product_id: item.product_id,
          batch_id: item.batch_id,
          quantity: item.quantity,
          unit_price:
            Number(item.unit_price).toFixed(2),
        })),

      }


      const response =
        await createOrder(payload)


      const orderId =
        response.data.id


      setSuccess(true)


      setTimeout(() => {
        navigate(`/admin/billing/${orderId}`)
      }, 500)


    } catch (err) {

      console.error(err)

      setError(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Unable to create bill."
      )

    } finally {

      setLoading(false)
    }
  }


  return (
    <div className="mx-auto max-w-7xl space-y-6">

      <div className="flex items-center gap-4">

        <Link
          to="/admin/billing"
          className="rounded-xl border bg-white p-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>

        <div>
          <h1 className="text-2xl font-bold">
            New Bill
          </h1>

          <p className="text-sm text-slate-500">
            Create a new customer sale
          </p>
        </div>

      </div>


      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}


      {success && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
          <CheckCircle className="h-5 w-5" />
          Bill created successfully.
        </div>
      )}


      <div className="grid gap-6 lg:grid-cols-3">


        {/* LEFT */}
        <div className="space-y-6 lg:col-span-2">


          {/* CUSTOMER */}

          <section className="rounded-2xl bg-white p-5 shadow-sm">

            <h2 className="mb-4 font-semibold">
              Customer
            </h2>

            <div className="grid gap-4 md:grid-cols-2">

              <input
                value={customerName}
                onChange={e =>
                  setCustomerName(e.target.value)
                }
                placeholder="Customer name"
                className="rounded-xl border px-4 py-3"
              />

              <input
                value={customerPhone}
                onChange={e =>
                  setCustomerPhone(e.target.value)
                }
                placeholder="Phone number"
                className="rounded-xl border px-4 py-3"
              />

            </div>

          </section>


          {/* PRODUCT SEARCH */}

          <section className="rounded-2xl bg-white p-5 shadow-sm">

            <h2 className="mb-4 font-semibold">
              Add Product
            </h2>

            <div className="relative">

              <Search
                className="absolute left-3 top-3.5 h-5 w-5 text-slate-400"
              />

              <input
                value={search}
                onChange={e =>
                  setSearch(e.target.value)
                }
                placeholder="Search medicine..."
                className="w-full rounded-xl border py-3 pl-10 pr-4"
              />

            </div>


            {search && filteredProducts.length > 0 && (

              <div className="mt-2 divide-y rounded-xl border">

                {filteredProducts.map(product => (

                  <button
                    key={product.id}
                    type="button"
                    onClick={() =>
                      selectProduct(product)
                    }
                    className="block w-full p-3 text-left hover:bg-slate-50"
                  >

                    <div className="font-medium">
                      {product.name}
                    </div>

                    {product.brand && (
                      <div className="text-xs text-slate-500">
                        {product.brand}
                      </div>
                    )}

                  </button>

                ))}

              </div>

            )}


            {selectedProduct && (

              <div className="mt-5 rounded-xl border p-4">

                <div className="mb-3 font-semibold">
                  {selectedProduct.name}
                </div>


                <label className="mb-2 block text-sm">
                  Select Batch
                </label>

                <select
                  value={
                    selectedBatch?.id || ""
                  }
                  onChange={e => {

                    const batch =
                      batches.find(
                        item =>
                          item.id ===
                          Number(e.target.value)
                      )

                    setSelectedBatch(batch || null)
                  }}
                  className="w-full rounded-xl border px-4 py-3"
                >

                  <option value="">
                    Select batch
                  </option>

                  {batches.map(batch => (

                    <option
                      key={batch.id}
                      value={batch.id}
                    >
                      {batch.batch_number}
                      {" — Stock "}
                      {batch.quantity}
                      {" — ₹"}
                      {batch.selling_price}
                    </option>

                  ))}

                </select>


                {selectedBatch && (

                  <div className="mt-4 grid gap-4 md:grid-cols-3">

                    <div>
                      <label className="text-xs text-slate-500">
                        MRP
                      </label>

                      <div className="font-semibold">
                        ₹{selectedBatch.mrp}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-slate-500">
                        Selling Price
                      </label>

                      <div className="font-semibold">
                        ₹{selectedBatch.selling_price}
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-slate-500">
                        Available
                      </label>

                      <div className="font-semibold">
                        {selectedBatch.quantity}
                      </div>
                    </div>

                  </div>

                )}


                <div className="mt-4 flex gap-3">

                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={e =>
                      setQuantity(e.target.value)
                    }
                    className="w-32 rounded-xl border px-4 py-3"
                  />

                  <button
                    type="button"
                    onClick={addToCart}
                    className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
                  >
                    Add to Bill
                  </button>

                </div>

              </div>

            )}

          </section>


          {/* CART */}

          <section className="rounded-2xl bg-white p-5 shadow-sm">

            <h2 className="mb-4 font-semibold">
              Bill Items
            </h2>


            {!cart.length ? (

              <div className="py-10 text-center text-sm text-slate-500">
                No products added.
              </div>

            ) : (

              <div className="space-y-3">

                {cart.map((item, index) => (

                  <div
                    key={item.batch_id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4"
                  >

                    <div>

                      <div className="font-semibold">
                        {item.product_name}
                      </div>

                      <div className="text-xs text-slate-500">
                        Batch {item.batch_number}
                      </div>

                      <div className="text-sm">
                        ₹{item.unit_price}
                      </div>

                    </div>


                    <div className="flex items-center gap-2">

                      <button
                        type="button"
                        onClick={() =>
                          changeQuantity(index, -1)
                        }
                        className="rounded-lg border p-2"
                      >
                        <Minus className="h-4 w-4" />
                      </button>

                      <span className="w-8 text-center">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          changeQuantity(index, 1)
                        }
                        className="rounded-lg border p-2"
                      >
                        <Plus className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          removeItem(index)
                        }
                        className="ml-2 rounded-lg p-2 text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>

                    </div>


                    <div className="font-semibold">
                      ₹
                      {(
                        item.quantity *
                        Number(item.unit_price)
                      ).toFixed(2)}
                    </div>

                  </div>

                ))}

              </div>

            )}

          </section>

        </div>


        {/* RIGHT */}

        <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">

          <h2 className="mb-5 text-lg font-bold">
            Bill Summary
          </h2>


          <div className="space-y-3 text-sm">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>
                ₹{subtotal.toFixed(2)}
              </span>
            </div>


            <div>

              <label className="mb-1 block">
                Discount
              </label>

              <input
                type="number"
                min="0"
                value={discount}
                onChange={e =>
                  setDiscount(e.target.value)
                }
                className="w-full rounded-xl border px-4 py-3"
              />

            </div>


            <div className="border-t pt-4">

              <label className="mb-1 block">
                Payment Method
              </label>

              <select
                value={paymentMethod}
                onChange={e =>
                  setPaymentMethod(e.target.value)
                }
                className="w-full rounded-xl border px-4 py-3"
              >
                <option value="cash">
                  Cash
                </option>

                <option value="upi">
                  UPI
                </option>

                <option value="card">
                  Card
                </option>

                <option value="razorpay">
                  Razorpay
                </option>
              </select>

            </div>


            <div className="flex justify-between border-t pt-4 text-lg font-bold">

              <span>Total</span>

              <span>
                ₹{total.toFixed(2)}
              </span>

            </div>


            <button
              type="button"
              disabled={loading || !cart.length}
              onClick={completeBill}
              className="mt-4 w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Creating Bill..."
                : "Complete Bill"}
            </button>

          </div>

        </aside>

      </div>

    </div>
  )
}