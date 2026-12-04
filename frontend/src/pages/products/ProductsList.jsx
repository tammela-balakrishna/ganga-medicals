import React, { useEffect, useState } from 'react'
import { Search, SlidersHorizontal, ShoppingBag } from 'lucide-react'
import { fetchProducts } from '../../services/api'
import ProductCard from '../../components/ProductCard'

const categories = [
  ['', 'All products'],
  ['human', 'Human medicines'],
  ['veterinary', 'Veterinary'],
  ['otc', 'Over the counter'],
]

export default function ProductsList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [query, setQuery] = useState('')
  const [prescription, setPrescription] = useState('')
  const [category, setCategory] = useState('')
  const [request, setRequest] = useState({})

  useEffect(() => {
    let current = true
    fetchProducts(request)
      .then(({ data }) => {
        if (current) setProducts(Array.isArray(data) ? data : data?.results || [])
      })
      .catch(() => {
        if (current) setError(true)
      })
      .finally(() => {
        if (current) setLoading(false)
      })
    return () => { current = false }
  }, [request])

  function load(search, requiresPrescription, selectedCategory) {
    setLoading(true)
    setError(false)
    setRequest({
      search: search.trim() || undefined,
      requires_prescription: requiresPrescription || undefined,
      category: selectedCategory || undefined,
    })
  }

  function reset() {
    setQuery('')
    setPrescription('')
    setCategory('')
    load('', '', '')
  }

  return (
    <div className="site-container catalog-page">
      <section className="catalog-hero" aria-labelledby="catalog-title">
        <div>
          <h1 id="catalog-title">Your pharmacy<br className="hidden sm:block" /> essentials.</h1>
          <p>Browse medicines and healthcare products. Pay in cash on delivery.</p>
        </div>
        <form
          className="catalog-search"
          onSubmit={event => { event.preventDefault(); load(query, prescription, category) }}
        >
          <label className="sr-only" htmlFor="catalog-search">Search medicines or brands</label>
          <Search size={21} aria-hidden="true" />
          <input id="catalog-search" type="search" placeholder="Search medicines or brands" value={query} onChange={event => setQuery(event.target.value)} />
          <button className="button-primary" type="submit">Search</button>
        </form>
      </section>

      <section className="catalog-content" aria-labelledby="products-heading">
        <div className="catalog-toolbar">
          <div>
            <h2 id="products-heading">Shop the catalog</h2>
            <p aria-live="polite">{loading ? 'Loading products…' : error ? 'Catalog unavailable' : `${products.length} ${products.length === 1 ? 'product' : 'products'}`}</p>
          </div>
          <div className="catalog-filters">
            <label className="filter-field">
              <SlidersHorizontal size={17} aria-hidden="true" />
              <span className="sr-only">Prescription filter</span>
              <select value={prescription} onChange={event => {
                setPrescription(event.target.value)
                load(query, event.target.value, category)
              }}>
                <option value="">All prescription statuses</option>
                <option value="false">No prescription required</option>
                <option value="true">Prescription required</option>
              </select>
            </label>
            {(query || prescription || category) && (
              <button className="text-button" type="button" onClick={reset}>Clear filters</button>
            )}
          </div>
        </div>

        <div className="category-tabs" aria-label="Product categories">
          {categories.map(([value, label]) => (
            <button key={label} type="button" aria-pressed={category === value} onClick={() => {
              setCategory(value)
              load(query, prescription, value)
            }}>{label}</button>
          ))}
        </div>

        {loading ? (
          <div className="product-grid" aria-busy="true" aria-label="Loading products">
            {Array.from({ length: 8 }, (_, index) => <div className="product-skeleton" key={index} />)}
          </div>
        ) : error || !products.length ? (
          <div className="store-empty" role={error ? 'alert' : undefined}>
            <ShoppingBag size={28} aria-hidden="true" />
            <h3>{error ? 'Couldn’t load the catalog' : 'No matching products'}</h3>
            <button className="button-secondary" type="button" onClick={error ? () => load(query, prescription, category) : reset}>
              {error ? 'Try again' : 'Clear filters'}
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </section>
    </div>
  )
}
