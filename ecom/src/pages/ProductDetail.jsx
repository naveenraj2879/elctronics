import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import styles from './ProductDetail.module.css'

export default function ProductDetail() {
  const { id }     = useParams()
  const navigate   = useNavigate()
  const { addToCart } = useCart()
  const product    = PRODUCTS.find(p => p.id === parseInt(id))
  const [qty, setQty]         = useState(1)
  const [activeThumb, setThumb] = useState(0)

  if (!product) {
    return (
      <div className="empty-state" style={{ paddingTop: '6rem' }}>
        <div className="empty-state-icon">😕</div>
        <h2>Product not found</h2>
        <p>This item may have been removed or the link is incorrect.</p>
        <button className="btn-primary" onClick={() => navigate('/products')}>
          Back to Products
        </button>
      </div>
    )
  }

  const related = PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4)
    .concat(PRODUCTS.filter(p => p.id !== product.id && p.category !== product.category))
    .slice(0, 4)

  const starStr = '★'.repeat(Math.floor(product.rating)) +
    (product.rating % 1 >= 0.5 ? '½' : '') +
    '☆'.repeat(5 - Math.ceil(product.rating))

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product)
    navigate('/cart')
  }

  return (
    <main>
      <div className="page-wrapper">
        {/* Breadcrumb */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <button onClick={() => navigate('/')}>Home</button>
          <span className="breadcrumb-sep">›</span>
          <button onClick={() => navigate('/products')}>Products</button>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        {/* Detail layout */}
        <div className={styles.layout}>
          {/* Images */}
          <div className={styles.imageSection}>
            <div className={styles.mainImage} aria-label={product.name}>
              <span className={styles.mainEmoji}>{product.emoji}</span>
            </div>
            <div className={styles.thumbs}>
              {[0, 1, 2].map(i => (
                <button
                  key={i}
                  className={`${styles.thumb} ${activeThumb === i ? styles.thumbActive : ''}`}
                  onClick={() => setThumb(i)}
                  aria-label={`Image ${i + 1}`}
                >
                  {product.emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className={styles.info}>
            {product.badge === 'sale' && <span className="badge badge-sale">% On Sale</span>}
            {product.badge === 'new'  && <span className="badge badge-new">✦ New Arrival</span>}

            <p className={styles.brand}>{product.brand}</p>
            <h1 className={styles.name}>{product.name}</h1>

            <div className={styles.ratingRow}>
              <span className="stars">{starStr}</span>
              <span className="stars-count">
                {product.rating} ({product.reviews.toLocaleString()} reviews)
              </span>
            </div>

            <div className={styles.priceRow}>
              <span className={styles.price}>₹{product.price.toLocaleString()}</span>
              {product.oldPrice && (
                <span className={styles.oldPrice}>₹{product.oldPrice.toLocaleString()}</span>
              )}
              {product.oldPrice && (
                <span className={styles.saveBadge}>
                  Save ₹{(product.oldPrice - product.price).toLocaleString()}
                </span>
              )}
            </div>

            <p className={styles.desc}>{product.desc}</p>

            {/* Specs */}
            <div className={styles.specs}>
              <p className={styles.specsTitle}>Specifications</p>
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className={styles.specRow}>
                  <span className={styles.specKey}>{key}</span>
                  <span className={styles.specVal}>{val}</span>
                </div>
              ))}
            </div>

            {/* Quantity */}
            <div className={styles.qtyRow}>
              <span className={styles.qtyLabel}>Quantity:</span>
              <div className="qty-control">
                <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
                <span className="qty-val" aria-live="polite">{qty}</span>
                <button className="qty-btn" onClick={() => setQty(q => q + 1)} aria-label="Increase quantity">+</button>
              </div>
            </div>

            <button className={styles.addToCartBtn} onClick={handleAddToCart}>
              🛒 Add to Cart
            </button>
            <button className={styles.wishlistBtn}>
              ♡ Add to Wishlist
            </button>

            <div className={styles.deliveryNote}>
              🚚 Free delivery · Ships in 1–3 business days · 30-day returns
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">You Might Also Like</h2>
            </div>
            <div className={styles.relatedGrid}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
