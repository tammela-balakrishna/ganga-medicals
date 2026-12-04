import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Package } from 'lucide-react'
import { getCatalogPrice } from '../utils/catalogPrice'

const categoryLabels = {
  human: 'Human medicines',
  veterinary: 'Veterinary',
  otc: 'Over the counter',
}

export default function ProductCard({ product }) {
  const [imageFailed, setImageFailed] = useState(false)
  const image = product.image || product.image_url
  const price = getCatalogPrice(product)
  const stock = Number(product.stock || 0)

  return (
    <Link className="store-product" to={`/products/${product.id}`}>
      <div className="store-product-image">
        {image && !imageFailed ? (
          <img src={image} alt="" loading="lazy" onError={() => setImageFailed(true)} />
        ) : <Package className="store-product-placeholder" size={40} strokeWidth={1.3} aria-hidden="true" />}
      </div>
      <div className="store-product-body">
        <div className="product-meta">
          {product.brand || categoryLabels[product.category] || 'Healthcare'}
        </div>
        <h3>{product.name}</h3>
        {product.description && <p className="product-description">{product.description}</p>}
        {product.requires_prescription && <p className="product-prescription">Prescription required</p>}
        <div className="store-product-bottom">
          <div>
            <strong>₹{price.amount.toFixed(2)}</strong>
            {price.label === 'Estimated price' && <span className="product-meta">Estimated price</span>}
            <span className={stock > 0 ? 'stock-available' : 'stock-unavailable'}>
              {stock > 5 ? 'In stock' : stock > 0 ? `Only ${stock} left` : 'Out of stock'}
            </span>
          </div>
          <span className="product-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
        </div>
      </div>
    </Link>
  )
}
