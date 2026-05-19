import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { productApi } from '../api/productApi'
import Toast from '../components/Toast'
import styles from './AllProducts.module.css'

export default function AllProducts() {
  const [products, setProducts] = useState([])
  const [filtered, setFiltered] = useState([])
  const [search, setSearch]     = useState('')
  const [view, setView]         = useState('grid')   // 'grid' | 'table'
  const [loading, setLoading]   = useState(true)
  const [toast, setToast]       = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await productApi.getAll()
      setProducts(res.data)
      setFiltered(res.data)
      setToast({ message: `Loaded ${res.data.length} product(s).`, type: 'success' })
    } catch {
      setToast({ message: 'Could not reach the server. Is Spring Boot running on :8081?', type: 'error' })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  useEffect(() => {
    const q = search.toLowerCase()
    setFiltered(q ? products.filter(p => p.name?.toLowerCase().includes(q)) : products)
  }, [search, products])

  return (
    <div className={styles.page}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div>
          <h1 className={styles.title}>
            All Products
            <span className={styles.countBadge}>{filtered.length}</span>
          </h1>
          <p className={styles.sub}>Browse and manage your complete product catalog.</p>
        </div>
        <div className={styles.toolbarRight}>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Filter by name…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className={styles.viewToggle}>
            <button
              className={`${styles.viewBtn} ${view === 'grid' ? styles.viewActive : ''}`}
              onClick={() => setView('grid')} title="Grid view"
            >
              <GridIcon />
            </button>
            <button
              className={`${styles.viewBtn} ${view === 'table' ? styles.viewActive : ''}`}
              onClick={() => setView('table')} title="Table view"
            >
              <ListIcon />
            </button>
          </div>
          <button className={styles.refreshBtn} onClick={load} disabled={loading}>
            <RefreshIcon /> {loading ? 'Loading…' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className={styles.spinner}>
          <span className={styles.spinIcon}><RefreshIcon /></span> Loading products…
        </div>
      ) : filtered.length === 0 ? (
        <div className={styles.empty}>
          <EmptyIcon />
          <p>No products found.</p>
        </div>
      ) : view === 'grid' ? (
        <div className={styles.grid}>
          {filtered.map(p => (
            <div key={p.id} className={styles.card}>
              <img
                className={styles.cardImg}
                src={p.photoUrl || ''}
                alt={p.name}
                onError={e => { e.target.src = 'https://placehold.co/400x180?text=No+Image' }}
              />
              <div className={styles.cardBody}>
                <h3 className={styles.cardName}>{p.name}</h3>
                <p className={styles.cardDesc}>{p.description}</p>
                <div className={styles.cardFooter}>
                  <span className={styles.price}>₹{p.price}</span>
                  <span className={styles.idBadge}>ID: {p.id}</span>
                </div>
                <div className={styles.cardActions}>
                  <Link to="/products/update" className={styles.aEdit}>✏ Edit</Link>
                  <Link to="/products/delete" className={styles.aDel}>🗑 Delete</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Image</th><th>ID</th><th>Name</th>
                <th>Description</th><th>Price</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <img className={styles.tableImg} src={p.photoUrl || ''}
                      alt={p.name}
                      onError={e => { e.target.src = 'https://placehold.co/56x56?text=?' }} />
                  </td>
                  <td>{p.id}</td>
                  <td><strong>{p.name}</strong></td>
                  <td className={styles.tdDesc}>{p.description}</td>
                  <td className={styles.tdPrice}>₹{p.price}</td>
                  <td>
                    <div className={styles.cardActions}>
                      <Link to="/products/update" className={styles.aEdit}>✏ Edit</Link>
                      <Link to="/products/delete" className={styles.aDel}>🗑 Delete</Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

function GridIcon()    { return <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg> }
function ListIcon()    { return <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg> }
function RefreshIcon() { return <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg> }
function EmptyIcon()   { return <svg width="52" height="52" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg> }
