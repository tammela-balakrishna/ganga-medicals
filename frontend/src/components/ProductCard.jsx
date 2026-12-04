import { getCatalogPrice } from '../utils/catalogPrice'
import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Package,
  ShoppingCart,
  ShieldCheck,
} from 'lucide-react'


function Placeholder() {
  return (
    <div className="
      flex
      h-full
      w-full
      items-center
      justify-center
      bg-gradient-to-br
      from-emerald-50
      to-slate-100
      text-emerald-300
    ">
      <Package className="h-12 w-12" strokeWidth={1.5} />
    </div>
  )
}


export default function ProductCard({ product }) {

  const img =
    product.image ||
    product.image_url ||
    null


  const price = getCatalogPrice(product)
  const stock = Number(product.stock || 0)

  const isOutOfStock = stock <= 0
  const isLowStock = stock > 0 && stock <= 5


  return (
    <Link
      to={`/products/${product.id}`}
      className="
        group
        block
        h-full
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-emerald-200
        hover:shadow-xl
        hover:shadow-slate-200/70
        focus:outline-none
        focus:ring-4
        focus:ring-emerald-500/10
      "
    >

      {/* =========================================
          IMAGE
      ========================================== */}

      <div className="
        relative
        aspect-[4/3]
        overflow-hidden
        bg-slate-50
      ">

        {img ? (

          <img
            src={img}
            alt={product.name}
            loading="lazy"
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              group-hover:scale-105
            "
          />

        ) : (

          <Placeholder />

        )}


        {/* Image overlay */}

        <div className="
          pointer-events-none
          absolute
          inset-0
          bg-gradient-to-t
          from-slate-900/10
          via-transparent
          to-transparent
          opacity-0
          transition
          duration-300
          group-hover:opacity-100
        " />


        {/* Category */}

        <div className="
          absolute
          left-3
          top-3
        ">

          <span className="
            inline-flex
            items-center
            rounded-full
            border
            border-white/60
            bg-white/90
            px-2.5
            py-1
            text-[11px]
            font-semibold
            text-slate-700
            shadow-sm
            backdrop-blur
          ">
            {product.category || 'Medicine'}
          </span>

        </div>


        {/* Prescription badge */}

        {product.requires_prescription && (

          <div className="
            absolute
            right-3
            top-3
          ">

            <span className="
              inline-flex
              items-center
              gap-1
              rounded-full
              bg-amber-50
              px-2.5
              py-1
              text-[11px]
              font-semibold
              text-amber-700
              shadow-sm
            ">

              <ShieldCheck className="h-3 w-3" />

              Prescription

            </span>

          </div>

        )}

      </div>


      {/* =========================================
          CONTENT
      ========================================== */}

      <div className="p-4 sm:p-5">

        {/* Brand */}

        {product.brand && (

          <p className="
            mb-1
            text-[11px]
            font-semibold
            uppercase
            tracking-wider
            text-emerald-600
          ">
            {product.brand}
          </p>

        )}


        {/* Product name */}

        <div className="
          flex
          items-start
          justify-between
          gap-3
        ">

          <h3 className="
            line-clamp-2
            min-h-[3rem]
            text-base
            font-bold
            leading-6
            text-slate-900
            transition-colors
            group-hover:text-emerald-700
          ">
            {product.name}
          </h3>


          <div className="
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            border-slate-200
            text-slate-400
            transition-all
            duration-300
            group-hover:border-emerald-200
            group-hover:bg-emerald-50
            group-hover:text-emerald-600
          ">

            <ArrowUpRight className="h-4 w-4" />

          </div>

        </div>


        {/* Description */}

        {product.description ? (

          <p className="
            mt-2
            line-clamp-2
            min-h-[2.5rem]
            text-sm
            leading-5
            text-slate-500
          ">
            {product.description}
          </p>

        ) : (

          <p className="
            mt-2
            min-h-[2.5rem]
            text-sm
            text-slate-400
          ">
            Quality healthcare product from Ganga Medicals.
          </p>

        )}


        {/* Divider */}

        <div className="
          my-4
          border-t
          border-slate-100
        " />


        {/* Price + Stock */}

        <div className="
          flex
          items-end
          justify-between
          gap-3
        ">

          <div>

            <p className="
              mb-1
              text-xs
              font-medium
              text-slate-400
            ">
              {price.label}
            </p>

            <p className="
              text-xl
              font-bold
              tracking-tight
              text-emerald-600
            ">
              ₹{price.amount.toFixed(2)}
            </p>

          </div>


          {/* Stock */}

          <div className="text-right">

            <p className="
              mb-1
              text-xs
              font-medium
              text-slate-400
            ">
              Availability
            </p>


            {isOutOfStock ? (

              <span className="
                inline-flex
                items-center
                gap-1.5
                rounded-full
                bg-red-50
                px-2.5
                py-1
                text-xs
                font-semibold
                text-red-600
              ">
                Out of stock
              </span>

            ) : isLowStock ? (

              <span className="
                inline-flex
                items-center
                gap-1.5
                rounded-full
                bg-amber-50
                px-2.5
                py-1
                text-xs
                font-semibold
                text-amber-700
              ">
                Only {stock} left
              </span>

            ) : (

              <span className="
                inline-flex
                items-center
                gap-1.5
                rounded-full
                bg-emerald-50
                px-2.5
                py-1
                text-xs
                font-semibold
                text-emerald-700
              ">
                In stock
              </span>

            )}

          </div>

        </div>


        {/* View product */}

        <div className="
          mt-4
          flex
          items-center
          justify-center
          gap-2
          rounded-xl
          bg-slate-50
          px-4
          py-2.5
          text-sm
          font-semibold
          text-slate-600
          transition-all
          duration-300
          group-hover:bg-emerald-600
          group-hover:text-white
        ">

          <ShoppingCart className="
            h-4
            w-4
          " />

          View Product

        </div>

      </div>

    </Link>
  )
}