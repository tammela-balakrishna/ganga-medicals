import React, { useEffect, useState } from 'react'
import { Search, SlidersHorizontal, Pill, RefreshCw } from 'lucide-react'

import { fetchProducts } from '../../services/api'
import ProductCard from '../../components/ProductCard'


export default function ProductsList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const [requiresRx, setRequiresRx] = useState('any')


  // =====================================================
  // LOAD PRODUCTS
  // =====================================================

  async function load(params) {
    setLoading(true)

    try {
      const res = await fetchProducts(params)

      setProducts(
        Array.isArray(res.data)
          ? res.data
          : (res.data?.results || [])
      )
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    load()
  }, [])


  // =====================================================
  // FILTER
  // =====================================================

  const submitFilter = (e) => {
    e?.preventDefault()

    const params = {}

    if (q) {
      params.search = q
    }

    if (requiresRx === 'true') {
      params.requires_prescription = true
    }

    if (requiresRx === 'false') {
      params.requires_prescription = false
    }

    load(params)
  }


  // =====================================================
  // CLEAR FILTERS
  // =====================================================

  const clearFilters = () => {
    setQ('')
    setRequiresRx('any')
    load()
  }


  return (
    <div className="min-h-screen bg-slate-50">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="
        border-b
        border-slate-200
        bg-white
      ">

        <div className="
          mx-auto
          max-w-7xl
          px-4
          py-8
          sm:px-6
          lg:px-8
        ">

          <div className="
            flex
            flex-col
            gap-4
            sm:flex-row
            sm:items-end
            sm:justify-between
          ">

            <div>

              <div className="
                mb-2
                flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-emerald-600
              ">

                <Pill className="h-4 w-4" />

                Ganga Medicals

              </div>

              <h1 className="
                text-3xl
                font-bold
                tracking-tight
                text-slate-900
                sm:text-4xl
              ">
                Medicines & Products
              </h1>

              <p className="
                mt-2
                max-w-2xl
                text-sm
                leading-relaxed
                text-slate-500
              ">
                Browse our range of medicines and
                healthcare products.
              </p>

            </div>


            {/* Product count */}

            <div className="
              inline-flex
              w-fit
              items-center
              rounded-full
              border
              border-slate-200
              bg-slate-50
              px-4
              py-2
              text-sm
              font-medium
              text-slate-600
            ">

              {loading
                ? 'Loading products...'
                : `${products.length} product${products.length !== 1 ? 's' : ''}`
              }

            </div>

          </div>

        </div>

      </div>


      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main className="
        mx-auto
        max-w-7xl
        px-4
        py-6
        sm:px-6
        sm:py-8
        lg:px-8
      ">


        {/* =================================================
            FILTER CARD
        ================================================= */}

        <div className="
          mb-8
          rounded-2xl
          border
          border-slate-200
          bg-white
          p-4
          shadow-sm
          sm:p-5
        ">

          <div className="
            mb-4
            flex
            items-center
            gap-2
          ">

            <div className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              bg-emerald-50
              text-emerald-600
            ">

              <SlidersHorizontal className="h-4 w-4" />

            </div>

            <div>

              <h2 className="
                text-sm
                font-semibold
                text-slate-900
              ">
                Find Products
              </h2>

              <p className="
                text-xs
                text-slate-500
              ">
                Search and filter the product catalogue
              </p>

            </div>

          </div>


          <form
            onSubmit={submitFilter}
            className="
              grid
              grid-cols-1
              gap-3
              lg:grid-cols-[1fr_240px_auto]
            "
          >

            {/* Search */}

            <div className="relative">

              <Search className="
                absolute
                left-4
                top-1/2
                h-5
                w-5
                -translate-y-1/2
                text-slate-400
              " />

              <input
                value={q}
                onChange={(e) =>
                  setQ(e.target.value)
                }
                placeholder="Search medicines, brands..."
                aria-label="Search products"
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  py-3
                  pl-12
                  pr-4
                  text-sm
                  text-slate-900
                  outline-none
                  transition
                  placeholder:text-slate-400
                  hover:border-slate-300
                  focus:border-emerald-500
                  focus:bg-white
                  focus:ring-4
                  focus:ring-emerald-500/10
                "
              />

            </div>


            {/* Prescription filter */}

            <select
              value={requiresRx}
              onChange={(e) =>
                setRequiresRx(e.target.value)
              }
              aria-label="Prescription filter"
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                bg-slate-50
                px-4
                py-3
                text-sm
                font-medium
                text-slate-700
                outline-none
                transition
                hover:border-slate-300
                focus:border-emerald-500
                focus:bg-white
                focus:ring-4
                focus:ring-emerald-500/10
              "
            >

              <option value="any">
                All Products
              </option>

              <option value="false">
                No Prescription
              </option>

              <option value="true">
                Requires Prescription
              </option>

            </select>


            {/* Buttons */}

            <div className="
              flex
              gap-2
            ">

              <button
                type="submit"
                disabled={loading}
                className="
                  flex
                  flex-1
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-emerald-600
                  px-5
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  shadow-emerald-600/20
                  transition
                  hover:bg-emerald-700
                  focus:outline-none
                  focus:ring-4
                  focus:ring-emerald-500/20
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >

                <Search className="h-4 w-4" />

                Search

              </button>


              <button
                type="button"
                onClick={clearFilters}
                disabled={loading}
                aria-label="Clear filters"
                title="Clear filters"
                className="
                  flex
                  h-11
                  w-11
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  text-slate-500
                  transition
                  hover:border-slate-300
                  hover:bg-slate-50
                  hover:text-slate-700
                  disabled:cursor-not-allowed
                  disabled:opacity-50
                "
              >

                <RefreshCw className="h-4 w-4" />

              </button>

            </div>

          </form>

        </div>


        {/* =================================================
            PRODUCTS
        ================================================= */}

        {loading ? (

          /* Loading */

          <div className="
            grid
            grid-cols-1
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          ">

            {Array.from({ length: 8 }).map(
              (_, index) => (

                <div
                  key={index}
                  className="
                    overflow-hidden
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    shadow-sm
                  "
                >

                  <div className="
                    h-52
                    animate-pulse
                    bg-slate-100"
                  />

                  <div className="space-y-3 p-5">

                    <div className="
                      h-4
                      w-3/4
                      animate-pulse
                      rounded
                      bg-slate-100"
                    />

                    <div className="
                      h-3
                      w-1/2
                      animate-pulse
                      rounded
                      bg-slate-100"
                    />

                    <div className="
                      h-9
                      w-full
                      animate-pulse
                      rounded-xl
                      bg-slate-100"
                    />

                  </div>

                </div>

              )
            )}

          </div>

        ) : products.length === 0 ? (

          /* Empty state */

          <div className="
            rounded-2xl
            border
            border-dashed
            border-slate-300
            bg-white
            px-6
            py-16
            text-center
          ">

            <div className="
              mx-auto
              mb-5
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-slate-100
              text-slate-400
            ">

              <Search className="h-7 w-7" />

            </div>


            <h3 className="
              text-lg
              font-semibold
              text-slate-900
            ">
              No products found
            </h3>


            <p className="
              mx-auto
              mt-2
              max-w-md
              text-sm
              leading-relaxed
              text-slate-500
            ">
              We couldn't find any products matching
              your current search or filter.
              Try changing your search criteria.
            </p>


            <button
              type="button"
              onClick={clearFilters}
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-emerald-600
                px-5
                py-2.5
                text-sm
                font-semibold
                text-white
                transition
                hover:bg-emerald-700
              "
            >

              <RefreshCw className="h-4 w-4" />

              Clear Filters

            </button>

          </div>

        ) : (

          /* Products */

          <div className="
            grid
            grid-cols-1
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          ">

            {products.map((product) => (

              <div
                key={product.id}
                className="
                  transition
                  duration-300
                  hover:-translate-y-1
                "
              >

                <ProductCard
                  product={product}
                />

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  )
}