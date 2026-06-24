import { useNavigate } from 'react-router-dom'
import { PRODUCTS, CATEGORIES } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import { TrustBar, Footer } from '../components/shared'
import styles from './Home.module.css'

export default function Home() {
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const featured = PRODUCTS.slice(0, 4)
  const onSale   = PRODUCTS.filter(p => p.badge === 'sale')

  return (
    <main>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>✦ New arrivals just dropped</span>
          <h1 className={styles.heroHeading}>
            Tech that <span className={styles.heroAccent}>works</span> for you.
          </h1>
          <p className={styles.heroSub}>
            Premium electronics curated for makers, creators, and professionals.
            Free shipping on orders over ₹4,999.
          </p>
          <div className={styles.heroBtns}>
            <button className="btn-primary" onClick={() => navigate('/products')}>
              Shop All Products
            </button>
            <button className="btn-outline-light" onClick={() => navigate('/products?q=sale')}>
              View Deals
            </button>
          </div>
        </div>
        <div className={styles.heroVisual} aria-hidden="true">⚡</div>
      </section>

      <TrustBar />

      {/* ── Categories ── */}
      <div className="page-wrapper">
        <div className="section">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <button className="see-all-link" onClick={() => navigate('/products')}>
              All categories →
            </button>
          </div>
          <div className={styles.catGrid}>
            {CATEGORIES.map(cat => (
              <button
                key={cat.name}
                className={styles.catCard}
                onClick={() => navigate(`/products?cat=${cat.name}`)}
                aria-label={`Browse ${cat.name}`}
              >
                <span className={styles.catEmoji}>{cat.emoji}</span>
                <span className={styles.catName}>{cat.name}</span>
                <span className={styles.catCount}>{cat.count} items</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Featured ── */}
        <div className="section">
          <div className="section-header">
            <h2 className="section-title">Featured Picks</h2>
            <button className="see-all-link" onClick={() => navigate('/products')}>
              See all →
            </button>
          </div>
          <div className={styles.productGrid}>
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>

        {/* ── Sale ── */}
        <div className="section">
          <div className="section-header">
            <h2 className="section-title">On Sale Now</h2>
            <button className="see-all-link" onClick={() => navigate('/products?q=sale')}>
              See all deals →
            </button>
          </div>
          <div className={styles.productGrid}>
            {onSale.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
