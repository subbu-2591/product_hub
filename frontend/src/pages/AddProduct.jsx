import { useState } from 'react'
import { productApi } from '../api/productApi'
import Toast from '../components/Toast'
import styles from './Form.module.css'

const EMPTY = { name: '', description: '', price: '', photoUrl: '' }

export default function AddProduct() {
  const [form, setForm]       = useState(EMPTY)
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)
  const [toast, setToast]     = useState(null)

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    setErrors(e => ({ ...e, [k]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim())        e.name        = 'Product name is required.'
    if (!form.description.trim()) e.description = 'Description is required.'
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) < 0)
                                  e.price       = 'Enter a valid price.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const payload = { ...form, price: parseInt(form.price) }
      const res = await productApi.create(payload)
      setToast({ message: res.data, type: 'success' })
      setForm(EMPTY)
    } catch (err) {
      setToast({ message: err.response?.data || 'Failed to add product.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={`${styles.headerIcon} ${styles.green}`}>
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/></svg>
        </div>
        <div>
          <h1 className={styles.title}>Add New Product</h1>
          <p className={styles.sub}>Fill in the details to create a product.</p>
        </div>
      </div>

      <form className={styles.card} onSubmit={handleSubmit} noValidate>
        <Field label="Product Name" required error={errors.name}>
          <input className={errors.name ? styles.inputError : styles.input}
            type="text" placeholder="e.g. Wireless Headphones"
            value={form.name} onChange={e => set('name', e.target.value)} />
        </Field>

        <Field label="Description" required error={errors.description}>
          <textarea className={`${errors.description ? styles.inputError : styles.input} ${styles.textarea}`}
            placeholder="Describe the product..."
            value={form.description} onChange={e => set('description', e.target.value)} />
        </Field>

        <Field label="Price (₹)" required error={errors.price}>
          <input className={errors.price ? styles.inputError : styles.input}
            type="number" placeholder="e.g. 1999" min="0"
            value={form.price} onChange={e => set('price', e.target.value)} />
        </Field>

        <Field label="Photo URL" error={errors.photoUrl}>
          <input className={styles.input}
            type="url" placeholder="https://example.com/image.jpg"
            value={form.photoUrl} onChange={e => set('photoUrl', e.target.value)} />
        </Field>

        {form.photoUrl && (
          <div className={styles.preview}>
            <img src={form.photoUrl} alt="Preview"
              onError={e => { e.target.style.display = 'none' }} />
          </div>
        )}

        <button type="submit" className={`${styles.btn} ${styles.btnGreen}`} disabled={loading}>
          {loading ? 'Saving…' : '+ Add Product'}
        </button>
      </form>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

function Field({ label, required, error, children }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}{required && <span className={styles.req}> *</span>}</label>
      {children}
      {error && <span className={styles.errMsg}>{error}</span>}
    </div>
  )
}
