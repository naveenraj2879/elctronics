import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './Cart.module.css'

export default function Cart() {
  const navigate = useNavigate()
  const { cart, updateQty, removeItem, cartCount, subtotal, shipping, tax, total } = useCart()

  if (cart.length === 0) {
    return (
      <main>
        <div className="page-header">
          <div className="page-header-inner">Your Cart</div>
        </div>
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <button className="btn-primary" onClick={() => navigate('/products')}>
            Start Shopping
          </button>
        </div>
      </main>
    )
  }

  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">
          Your Cart ({cartCount} item{cartCount !== 1 ? 's' : ''})
        </div>
      </div>

      <div className={styles.layout}>
        {/* Items */}
        <div>
          {cart.map(item => (
            <div key={item.id} className={styles.item}>
              <div className={styles.itemImage}>{item.emoji}</div>

              <div className={styles.itemInfo}>
                <p className={styles.itemBrand}>{item.brand}</p>
                <p className={styles.itemName}>{item.name}</p>
                <p className={styles.itemVariant}>In Stock · Free delivery</p>

                <div className={styles.itemActions}>
                  <div className="qty-control">
                    <button className="qty-btn" style={{ width: 30, height: 30, fontSize: 16 }}
                      onClick={() => updateQty(item.id, -1)} aria-label="Decrease">−</button>
                    <span className="qty-val" style={{ fontSize: 14 }}>{item.qty}</span>
                    <button className="qty-btn" style={{ width: 30, height: 30, fontSize: 16 }}
                      onClick={() => updateQty(item.id, 1)} aria-label="Increase">+</button>
                  </div>
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className={styles.itemPrice}>
                ₹{(item.price * item.qty).toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className={styles.summary}>
          <h2 className={styles.summaryTitle}>Order Summary</h2>

          <div className={styles.summaryRow}>
            <span>Subtotal ({cartCount} items)</span>
            <span>₹{subtotal.toLocaleString()}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Shipping</span>
            <span className={shipping === 0 ? styles.free : ''}>{shipping === 0 ? 'Free' : `₹${shipping.toLocaleString()}`}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>GST (18%)</span>
            <span>₹{tax.toLocaleString()}</span>
          </div>

          <div className={styles.summaryDivider} />

          <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
            <span>Total</span>
            <span>₹{total.toLocaleString()}</span>
          </div>

          {/* Promo */}
          <div className={styles.promoRow}>
            <input className={styles.promoInput} placeholder="Promo code" aria-label="Promo code" />
            <button className={styles.promoApply}>Apply</button>
          </div>

          <button
            className={styles.checkoutBtn}
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout →
          </button>

          <p className={styles.secureNote}>🔒 SSL encrypted · Secure checkout</p>
        </aside>
      </div>
    </main>
  )
}
