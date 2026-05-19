import { useState } from 'react'
import { productApi } from '../api/productApi'
import Toast from '../components/Toast'
import styles from './Form.module.css'
import card from './AllProducts.module.css'

export default function ViewProduct() {
  const [searchId, setSearchId] = useState('')
  const [product, setProduct]   = useState(null)
  const [loading, setLoading]   = useState(false)
  const [toast, setToast]       = useState(null)

  const handleSearch = async () => {
    if (!searchId.trim()) {
      setToast({ message: 'Please enter a product ID.', type: 'error' })
      return
    }
    setLoading(true)
    setProduct(null)
    try {
      const res = await productApi.getById(searchId)
      setProduct(res.data)
      setToast({ message: 'Product found.', type: 'success' })
    } catch {
      setToast({ message: 'Product not found.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page} style={{ maxWidth: 640 }}>
      <div className={styles.header}>
        <div className={`${styles.headerIcon} ${styles.purple}`}>
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>
        <div>
          <h1 className={styles.title}>Search Product</h1>
          <p className={styles.sub}>Enter a product ID to view its full details.</p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.fetchRow}>
          <input
            className={styles.input}
            type="number"
            placeholder="Enter Product ID"
            value={searchId}
            onChange={e => setSearchId(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          <button className={styles.fetchBtn} onClick={handleSearch} disabled={loading}>
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>

        {product && (
          <>
            <hr className={styles.divider} />
            <div className={card.detailCard}>
              <img
                className={card.detailImg}
                src={product.photoUrl || ''}
                alt={product.name}
                onError={e => { e.target.src = 'https://placehold.co/600x240?text=No+Image' }}
              />
              <div className={card.detailBody}>
                <div className={card.detailRow}>
                  <h2 className={card.detailName}>{product.name}</h2>
                  <span className={card.idBadge}>ID: {product.id}</span>
                </div>
                <p className={card.detailDesc}>{product.description}</p>
                <span className={card.priceBig}>₹{product.price}</span>
                {product.photoUrl && (
                  <p className={card.urlText}>🔗 {product.photoUrl}</p>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}
