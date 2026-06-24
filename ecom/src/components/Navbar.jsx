import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { cartCount } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [search, setSearch] = useState('')

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      navigate(`/products?q=${encodeURIComponent(search.trim())}`)
      setSearch('')
    }
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        Nex<span className={styles.logoAccent}>us</span>
      </Link>

      <div className={styles.links}>
        <Link to="/"        className={`${styles.link} ${isActive('/')         ? styles.active : ''}`}>Home</Link>
        <Link to="/products"className={`${styles.link} ${isActive('/products') ? styles.active : ''}`}>Products</Link>
        <a href="#"         className={styles.link}>Deals</a>
        <a href="#"         className={styles.link}>Support</a>
      </div>

      <div className={styles.right}>
        <input
          type="search"
          className={styles.search}
          placeholder="Search gadgets…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          aria-label="Search products"
        />
        <Link to="/cart" className={styles.cartBtn} aria-label={`Cart – ${cartCount} items`}>
          <span>🛒</span>
          <span>Cart</span>
          {cartCount > 0 && (
            <span className={styles.cartBadge}>{cartCount}</span>
          )}
        </Link>
      </div>
    </nav>
  )
}
