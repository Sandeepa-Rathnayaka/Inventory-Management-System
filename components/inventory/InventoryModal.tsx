'use client'

import { useState, useEffect, useCallback } from 'react'
import { X, Package } from 'lucide-react'
import type { InventoryItem, InventoryFormData } from '@/types'

interface Props {
  item: InventoryItem | null
  onClose: () => void
  onSave: (data: InventoryFormData) => void
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 8,
  border: '1.5px solid var(--border)',
  background: 'var(--surface)',
  color: 'var(--text-primary)',
  fontSize: 14,
  fontFamily: 'inherit',
  outline: 'none',
  transition: 'border-color 0.15s, box-shadow 0.15s',
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--text-secondary)',
  marginBottom: 6,
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
}

export default function InventoryModal({ item, onClose, onSave }: Props) {
  const [form, setForm] = useState({ item_name: '', weight: '', quantity: '', price: '' })
  const [focused, setFocused] = useState<string | null>(null)

  useEffect(() => {
    if (item) setForm({
      item_name: item.item_name,
      weight: String(item.weight),
      quantity: String(item.quantity),
      price: String(item.price),
    })
  }, [item])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      item_name: form.item_name,
      weight: parseFloat(form.weight),
      quantity: parseInt(form.quantity),
      price: parseFloat(form.price),
    })
  }

  const total = (parseFloat(form.price) || 0) * (parseInt(form.quantity) || 0)

  const getInputStyle = (name: string): React.CSSProperties => ({
    ...inputStyle,
    borderColor: focused === name ? 'var(--accent-blue)' : 'var(--border)',
    boxShadow: focused === name ? '0 0 0 3px rgba(37,99,235,0.1)' : 'none',
  })

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(15,28,63,0.18)',
      backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20,
    }}>
      <div style={{
        background: 'var(--surface)', borderRadius: 16,
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-lg)',
        width: '100%', maxWidth: 480,
        animation: 'fadeUp 0.25s ease',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 24px', borderBottom: '1px solid var(--border-light)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 9,
              background: 'var(--accent-blue-light)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Package size={17} color="var(--accent-blue)" />
            </div>
            <div>
              <h2 className="font-display" style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>
                {item ? 'Edit Item' : 'New Inventory Item'}
              </h2>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 1 }}>
                {item ? 'Update item details below' : 'Fill in the details to add a new item'}
              </p>
            </div>
          </div>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: 8, border: '1px solid var(--border)',
            background: 'var(--surface-2)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)',
            transition: 'all 0.15s',
          }}>
            <X size={15} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

            <div>
              <label style={labelStyle}>Item Name</label>
              <input name="item_name" value={form.item_name} onChange={handleChange} required
                placeholder="e.g. Biscuits, Flour..."
                style={getInputStyle('item_name')}
                onFocus={() => setFocused('item_name')} onBlur={() => setFocused(null)}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <label style={labelStyle}>Weight (kg)</label>
                <input name="weight" type="number" step="0.01" min="0"
                  value={form.weight} onChange={handleChange} required placeholder="0.00"
                  style={getInputStyle('weight')}
                  onFocus={() => setFocused('weight')} onBlur={() => setFocused(null)}
                />
              </div>
              <div>
                <label style={labelStyle}>Quantity</label>
                <input name="quantity" type="number" min="0"
                  value={form.quantity} onChange={handleChange} required placeholder="0"
                  style={getInputStyle('quantity')}
                  onFocus={() => setFocused('quantity')} onBlur={() => setFocused(null)}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Unit Price (Rs)</label>
              <input name="price" type="number" step="0.01" min="0"
                value={form.price} onChange={handleChange} required placeholder="0.00"
                style={getInputStyle('price')}
                onFocus={() => setFocused('price')} onBlur={() => setFocused(null)}
              />
            </div>

            {/* Total preview */}
            <div style={{
              background: 'var(--accent-blue-light)',
              border: '1.5px solid #bfdbfe',
              borderRadius: 10, padding: '14px 18px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent-blue)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Total Amount
                </p>
                <p style={{ fontSize: 11, color: '#60a5fa', marginTop: 2 }}>price × quantity</p>
              </div>
              <span className="font-display" style={{ fontSize: 24, fontWeight: 700, color: 'var(--accent-blue)' }}>
                Rs{total.toFixed(2)}
              </span>
            </div>

          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
            <button type="button" onClick={onClose} style={{
              flex: 1, padding: '11px 0', borderRadius: 9,
              border: '1.5px solid var(--border)',
              background: 'var(--surface-2)',
              color: 'var(--text-secondary)',
              fontSize: 14, fontWeight: 600, cursor: 'pointer',
              fontFamily: 'inherit', transition: 'all 0.15s',
            }}>
              Cancel
            </button>
            <button type="submit" style={{
              flex: 1, padding: '11px 0', borderRadius: 9,
              border: 'none',
              background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
              color: 'white', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
              boxShadow: '0 4px 14px rgba(37,99,235,0.35)',
              transition: 'all 0.15s',
            }}>
              {item ? 'Save Changes' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}