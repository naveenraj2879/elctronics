import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const handleAdd = (e) => {
    e.stopPropagation()
    addToCart(product)
  }

  const starStr = '★'.repeat(Math.floor(product.rating)) +
    (product.rating % 1 >= 0.5 ? '½' : '') +
    '☆'.repeat(5 - Math.ceil(product.rating))

  return (
    <article
      className={styles.card}
      onClick={() => navigate(`/product/${product.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/product/${product.id}`)}
      aria-label={`${product.name} – ₹${product.price}`}
    >
      <div className={styles.imageWrap}>
        <span className={styles.emoji} aria-hidden="true">{product.emoji}</span>
      </div>

      <div className={styles.body}>
        {product.badge === 'sale' && <span className="badge badge-sale">% Sale</span>}
        {product.badge === 'new'  && <span className="badge badge-new">✦ New</span>}

        <p className={styles.brand}>{product.brand}</p>
        <h3 className={styles.name}>{product.name}</h3>

        <div className={styles.rating}>
          <span className="stars">{starStr}</span>
          <span className="stars-count">({product.reviews.toLocaleString()})</span>
        </div>

        <p className={styles.desc}>{product.desc.slice(0, 72)}…</p>

        <div className={styles.footer}>
          <div className={styles.priceRow}>
            <span className={styles.price}>₹{product.price.toLocaleString()}</span>
            {product.oldPrice && (
              <span className={styles.oldPrice}>₹{product.oldPrice.toLocaleString()}</span>
            )}
          </div>
          <button
            className={styles.addBtn}
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  )
}
