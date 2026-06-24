import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'
import styles from './Products.module.css'

const UNIQUE_CATS = [...new Set(PRODUCTS.map(p => p.category))]

export default function Products() {
  const [searchParams] = useSearchParams()
  const initialCat = searchParams.get('cat') || ''

  const [selectedCats, setSelectedCats] = useState(initialCat ? [initialCat] : [])
  const [priceRange, setPriceRange]     = useState('all')
  const [sort, setSort]                 = useState('featured')

  const toggleCat = (cat) =>
    setSelectedCats(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )

  const filtered = useMemo(() => {
    let items = [...PRODUCTS]
    if (selectedCats.length) items = items.filter(p => selectedCats.includes(p.category))
    if (priceRange === 'under25000')  items = items.filter(p => p.price < 25000)
    if (priceRange === '25000to75000')  items = items.filter(p => p.price >= 25000 && p.price <= 75000)
    if (priceRange === 'over75000')   items = items.filter(p => p.price > 75000)
    if (sort === 'price-asc')       items.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc')      items.sort((a, b) => b.price - a.price)
    if (sort === 'rating')          items.sort((a, b) => b.rating - a.rating)
    return items
  }, [selectedCats, priceRange, sort])

  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">All Products</div>
      </div>

      <div className={styles.layout}>
        {/* ── Sidebar Filters ── */}
        <aside className={styles.sidebar}>
          <h2 className={styles.filterTitle}>Filters</h2>

          <div className={styles.filterBlock}>
            <p className={styles.filterLabel}>Category</p>
            {UNIQUE_CATS.map(cat => (
              <label key={cat} className={styles.filterOption}>
                <input
                  type="checkbox"
                  checked={selectedCats.includes(cat)}
                  onChange={() => toggleCat(cat)}
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>

          <div className={styles.filterBlock}>
            <p className={styles.filterLabel}>Price</p>
            {[
              ['all',      'All prices'],
              ['under25000', 'Under ₹25,000'],
              ['25000to75000', '₹25,000 – ₹75,000'],
              ['over75000',  'Over ₹75,000'],
            ].map(([val, label]) => (
              <label key={val} className={styles.filterOption}>
                <input
                  type="radio"
                  name="price"
                  checked={priceRange === val}
                  onChange={() => setPriceRange(val)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>

          <div className={styles.filterBlock}>
            <p className={styles.filterLabel}>Availability</p>
            <label className={styles.filterOption}>
              <input type="checkbox" defaultChecked />
              <span>In stock</span>
            </label>
          </div>

          {(selectedCats.length > 0 || priceRange !== 'all') && (
            <button
              className={styles.clearBtn}
              onClick={() => { setSelectedCats([]); setPriceRange('all') }}
            >
              Clear all filters
            </button>
          )}
        </aside>

        {/* ── Product Grid ── */}
        <div>
          <div className={styles.gridHeader}>
            <p className={styles.resultsCount}>
              {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
            </p>
            <select
              className={styles.sortSelect}
              value={sort}
              onChange={e => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h2>No products found</h2>
              <p>Try adjusting your filters.</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
