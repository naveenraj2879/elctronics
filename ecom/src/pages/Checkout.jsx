import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './Checkout.module.css'

const STEPS = ['Shipping', 'Payment', 'Confirm']

function StepIndicator({ current }) {
  return (
    <div className={styles.steps} aria-label="Checkout progress">
      {STEPS.map((label, i) => {
        const state = i + 1 < current ? 'done' : i + 1 === current ? 'active' : 'pending'
        return (
          <div key={label} className={styles.stepGroup}>
            {i > 0 && <div className={`${styles.stepLine} ${state !== 'pending' || i + 1 === current ? styles.stepLineDone : ''}`} />}
            <div className={styles.step}>
              <div className={`${styles.stepNum} ${styles[state]}`}>
                {state === 'done' ? '✓' : i + 1}
              </div>
              <span className={styles.stepLabel}>{label}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function FormField({ label, placeholder, type = 'text', autoComplete }) {
  return (
    <div className={styles.formGroup}>
      <label className={styles.formLabel}>{label}</label>
      <input
        className={styles.formInput}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
    </div>
  )
}

export default function Checkout() {
  const navigate   = useNavigate()
  const { cart, subtotal, total, clearCart } = useCart()
  const [step, setStep]       = useState(1)
  const [payment, setPayment] = useState('card')
  const [orderId]             = useState(() => Math.floor(Math.random() * 90000 + 10000))

  const handlePlaceOrder = () => {
    setStep(3)
    clearCart()
  }

  return (
    <main>
      <div className="page-header">
        <div className="page-header-inner">Checkout</div>
      </div>

      <div className={styles.layout}>
        <div>
          <StepIndicator current={step} />

          {/* ── Step 1: Shipping ── */}
          {step === 1 && (
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Shipping Information</h2>
              <div className={styles.formGrid}>
                <FormField label="First Name"    placeholder="Naveen"            autoComplete="given-name" />
                <FormField label="Last Name"     placeholder="Raj"           autoComplete="family-name" />
                <FormField label="Email"         placeholder="abc@email.in"  type="email" autoComplete="email" />
                <FormField label="Phone"         placeholder="+91 98765 43210"  type="tel"  autoComplete="tel" />
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label className={styles.formLabel}>Address</label>
                  <input className={styles.formInput} placeholder="Dubai Main Road,Dubai Kuruku santdhu,Dubai-" autoComplete="street-address" />
                </div>
                <FormField label="City"    placeholder="Salem"        autoComplete="address-level2" />
                <FormField label="State"   placeholder="Tamil Nadu"   autoComplete="address-level1" />
                <FormField label="PIN Code" placeholder="637501"       autoComplete="postal-code" />
                <FormField label="Country" placeholder="India"          autoComplete="country" />
              </div>
              <button className={styles.continueBtn} onClick={() => setStep(2)}>
                Continue to Payment →
              </button>
            </div>
          )}

          {/* ── Step 2: Payment ── */}
          {step === 2 && (
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Payment Method</h2>

              {[
                ['💳', 'card',       'Credit / Debit Card'],
                ['📱', 'upi',        'UPI (Google Pay / PhonePe / Paytm)'],
                ['🏦', 'netbanking', 'Net Banking'],
              ].map(([icon, val, label]) => (
                <button
                  key={val}
                  className={`${styles.payOption} ${payment === val ? styles.paySelected : ''}`}
                  onClick={() => setPayment(val)}
                  aria-pressed={payment === val}
                >
                  <span className={styles.payIcon}>{icon}</span>
                  <span className={styles.payLabel}>{label}</span>
                  {payment === val && <span className={styles.payCheck}>✓</span>}
                </button>
              ))}

              {payment === 'card' && (
                <div className={styles.cardFields}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Card Number</label>
                    <input className={styles.formInput} placeholder="•••• •••• •••• ••••" autoComplete="cc-number" />
                  </div>
                  <div className={styles.formGrid}>
                    <FormField label="Expiry" placeholder="MM / YY" autoComplete="cc-exp" />
                    <FormField label="CVV"    placeholder="•••"      autoComplete="cc-csc" />
                  </div>
                  <FormField label="Name on Card" placeholder="Aarav Sharma" autoComplete="cc-name" />
                </div>
              )}

              {payment === 'upi' && (
                <div className={styles.cardFields}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>UPI ID (VPA)</label>
                    <input className={styles.formInput} placeholder="username@upi" />
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
                    You will receive a payment request on your UPI app (Google Pay, PhonePe, Paytm, etc.).
                  </p>
                </div>
              )}

              {payment === 'netbanking' && (
                <div className={styles.cardFields}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Select Bank</label>
                    <select className={styles.formInput} defaultValue="">
                      <option value="" disabled>-- Choose Your Bank --</option>
                      <option value="sbi">State Bank of India</option>
                      <option value="hdfc">HDFC Bank</option>
                      <option value="icici">ICICI Bank</option>
                      <option value="axis">Axis Bank</option>
                      <option value="kotak">Kotak Mahindra Bank</option>
                    </select>
                  </div>
                </div>
              )}

              <div className={styles.stepBtns}>
                <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
                <button className={styles.continueBtn} style={{ flex: 1 }} onClick={handlePlaceOrder}>
                  Place Order →
                </button>
              </div>
            </div>
          )}

          {/* ── Step 3: Confirmation ── */}
          {step === 3 && (
            <div className={`${styles.card} ${styles.confirmCard}`}>
              <div className={styles.confirmIcon}>✅</div>
              <h2 className={styles.confirmTitle}>Order Placed!</h2>
              <p className={styles.confirmSub}>
                Thank you for your purchase. A confirmation email is on its way.
              </p>
              <div className={styles.orderIdBadge}>Order #{`NX-${orderId}`}</div>
              <p className={styles.confirmNote}>
                Your order is being processed and will ship within 1–3 business days.
              </p>
              <button className="btn-primary" onClick={() => navigate('/')}>
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* ── Order Summary sidebar ── */}
        {step < 3 && (
          <aside className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            {cart.map(item => (
              <div key={item.id} className={styles.summaryItem}>
                <span className={styles.summaryEmoji}>{item.emoji}</span>
                <span className={styles.summaryName}>
                  {item.name.slice(0, 24)}{item.name.length > 24 ? '…' : ''} ×{item.qty}
                </span>
                <span className={styles.summaryPrice}>
                  ₹{(item.price * item.qty).toLocaleString()}
                </span>
              </div>
            ))}
            <div className={styles.summaryDivider} />
            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            <p className={styles.secureNote}>🔒 SSL encrypted · Secure checkout</p>
          </aside>
        )}
      </div>
    </main>
  )
}
