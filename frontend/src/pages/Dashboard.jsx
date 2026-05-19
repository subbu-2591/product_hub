import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productApi } from '../api/productApi'
import styles from './Dashboard.module.css'

const CARDS = [
  { label: 'Add Product',    to: '/products/add',    color: 'green',  desc: 'Create a new product entry.',           icon: PlusIcon },
  { label: 'Update Product', to: '/products/update', color: 'blue',   desc: 'Edit an existing product.',             icon: EditIcon },
  { label: 'Delete Product', to: '/products/delete', color: 'red',    desc: 'Remove a product permanently.',         icon: TrashIcon },
  { label: 'Search Product', to: '/products/view',   color: 'purple', desc: 'Look up a product by ID.',              icon: SearchIcon },
  { label: 'All Products',   to: '/products',        color: 'amber',  desc: 'Browse the full product catalog.',      icon: ListIcon },
]

export default function Dashboard() {
  const [count, setCount] = useState('—')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    productApi.getAll()
      .then(r => setCount(r.data.length))
      .catch(() => setCount('—'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h1>Welcome, Admin</h1>
          <p>Manage your product catalog — add, update, delete, and search products from one place.</p>
        </div>
        <div className={styles.statBadge}>
          <span className={styles.statNum}>{loading ? '…' : count}</span>
          <span className={styles.statLabel}>Total Products</span>
        </div>
      </div>

      {/* Operation cards */}
      <div className={styles.grid}>
        {CARDS.map(({ label, to, color, desc, icon: Icon }) => (
          <Link key={to} to={to} className={`${styles.card} ${styles[color]}`}>
            <div className={styles.cardIcon}><Icon /></div>
            <h3>{label}</h3>
            <p>{desc}</p>
            <span className={styles.cardArrow}>→</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

function PlusIcon()   { return <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/></svg> }
function EditIcon()   { return <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg> }
function TrashIcon()  { return <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg> }
function SearchIcon() { return <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg> }
function ListIcon()   { return <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg> }
