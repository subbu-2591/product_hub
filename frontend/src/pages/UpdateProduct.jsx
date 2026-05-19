import { useState } from 'react'
import { productApi } from '../api/productApi'
import Toast from '../components/Toast'
import styles from './Form.module.css'

const EMPTY = { id: '', name: '', description: '', price: '', photoUrl: '' }

export default function UpdateProduct() {
  const [fetchId, setFetchId]   = useState('')
  const [form, setForm]         = useState(EMPTY)
  const [loaded, setLoaded]     = useState(false)
  const [errors, setErrors]     = useState({})
  const [fetching, setFetching] = useState(false)
  const [saving, setSaving]     = useState(false)
  const [toast, setToast]       = useState(null)

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    setErrors(e => ({ ...e, [k]: '' }))
  }

  const handleFetch = async () => {
    if (!fetchId.trim()) { setToast({ message: 'Enter a product ID.', type: 'error' }); return }
    setFetching(true)
    try {
      const res = await productApi.getById(fetchId)
      const p = res.data
      setForm({ id: p.id, name: p.name ?? '', description: p.description ?? '', price: p.price ?? '', photoUrl: p.photoUrl ?? '' })
      setLoaded(true)
      setToast({ message: 'Product loaded — edit and save.', type: 'info' })
    } catch {
      setToast({ message: 'Product not found.', type: 'error' })
      setLoaded(false)
    } finally {
      setFetching(false)
    }
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())        e.name        = 'Name is required.'
    if (!form.description.trim()) e.description = 'Description is required.'
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) < 0)
                                  e.price       = 'Enter a valid price.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSaving(true)
    try {
      const payload = { ...form, id: parseInt(form.id), price: parseInt(form.price) }
      const res = await productApi.update(payload)
      setToast({ message: res.data, type: 'success' })
    } catch (err) {
      setToast({ message: err.response?.data || 'Update failed.', type: 'error' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={`${styles.headerIcon} ${styles.blue}`}>
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
        </div>
        <div>
          <h1 className={styles.title}>Update Product</h1>
          <p className={styles.sub}>Load a product by ID, then edit and save.</p>
        </div>
      </div>

      <div className={styles.card}>
        {/* Step 1 */}
        <p className={styles.stepLabel}>Step 1 — Load product</p>
        <div className={styles.fetchRow}>
          <input className={styles.input} type="number" placeholder="Enter Product ID"
            value={fetchId} onChange={e => setFetchId(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleFetch()} />
          <button className={styles.fetchBtn} onClick={handleFetch} disabled={fetching}>
            {fetching ? 'Loading…' : 'Load'}
          </button>
        </div>

        {loaded && (
          <form onSubmit={handleSubmit} noValidate style={{ display: 'contents' }}>
            <hr className={styles.divider} />
            <p className={styles.stepLabel}>Step 2 — Edit details</p>

            <div className={styles.field}>
              <label className={styles.label}>Product Name <span className={styles.req}>*</span></label>
              <input className={errors.name ? styles.inputError : styles.input}
                type="text" value={form.name} onChange={e => set('name', e.target.value)} />
              {errors.name && <span className={styles.errMsg}>{errors.name}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Description <span className={styles.req}>*</span></label>
              <textarea className={`${errors.description ? styles.inputError : styles.input} ${styles.textarea}`}
                value={form.description} onChange={e => set('description', e.target.value)} />
              {errors.description && <span className={styles.errMsg}>{errors.description}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Price (₹) <span className={styles.req}>*</span></label>
              <input className={errors.price ? styles.inputError : styles.input}
                type="number" min="0" value={form.price} onChange={e => set('price', e.target.value)} />
              {errors.price && <span className={styles.errMsg}>{errors.price}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Photo URL</label>
              <input className={styles.input} type="url" value={form.photoUrl}
                onChange={e => set('photoUrl', e.target.value)} />
            </div>

            {form.photoUrl && (
              <div className={styles.preview}>
                <img src={form.photoUrl} alt="Preview" onError={e => { e.target.style.display = 'none' }} />
              </div>
            )}

            <button type="submit" className={`${styles.btn} ${styles.btnBlue}`} disabled={saving}>
              {saving ? 'Saving…' : '✓ Save Changes'}
            </button>
          </form>
        )}
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}
