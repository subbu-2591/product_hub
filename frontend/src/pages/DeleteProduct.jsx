import { useState } from 'react'
import { productApi } from '../api/productApi'
import Toast from '../components/Toast'
import ConfirmModal from '../components/ConfirmModal'
import styles from './Form.module.css'

export default function DeleteProduct() {
  const [deleteId, setDeleteId]   = useState('')
  const [preview, setPreview]     = useState(null)
  const [modal, setModal]         = useState(false)
  const [loading, setLoading]     = useState(false)
  const [toast, setToast]         = useState(null)

  // Try to load a preview when the user types an ID
  const handlePreview = async () => {
    if (!deleteId.trim()) { setToast({ message: 'Enter a product ID.', type: 'error' }); return }
    try {
      const res = await productApi.getById(deleteId)
      setPreview(res.data)
    } catch {
      setPreview(null)
    }
    setModal(true)
  }

  const handleDelete = async () => {
    setModal(false)
    setLoading(true)
    try {
      const res = await productApi.remove(deleteId)
      setToast({ message: res.data, type: 'success' })
      setDeleteId('')
      setPreview(null)
    } catch (err) {
      setToast({ message: err.response?.data || 'Delete failed.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={`${styles.headerIcon} ${styles.red}`}>
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        </div>
        <div>
          <h1 className={styles.title}>Delete Product</h1>
          <p className={styles.sub}>Enter a product ID to permanently remove it.</p>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.field}>
          <label className={styles.label}>Product ID <span className={styles.req}>*</span></label>
          <div className={styles.fetchRow}>
            <input className={styles.input} type="number" placeholder="Enter Product ID"
              value={deleteId} onChange={e => { setDeleteId(e.target.value); setPreview(null) }}
              onKeyDown={e => e.key === 'Enter' && handlePreview()} />
            <button className={`${styles.fetchBtn}`} style={{ background: '#dc2626' }}
              onClick={handlePreview} disabled={loading}>
              {loading ? 'Deleting…' : 'Delete'}
            </button>
          </div>
        </div>
      </div>

      <ConfirmModal
        open={modal}
        danger
        title="Confirm Deletion"
        message={
          preview
            ? `Delete "${preview.name}" (ID: ${preview.id})? This cannot be undone.`
            : `Delete product ID ${deleteId}? This cannot be undone.`
        }
        onConfirm={handleDelete}
        onCancel={() => setModal(false)}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}
