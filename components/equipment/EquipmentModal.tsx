'use client'

import { useState, useEffect } from 'react'
import { X, Wrench, ShieldCheck } from 'lucide-react'
import type { EquipmentItem, EquipmentFormData } from '@/types'

const WARRANTY_OPTIONS = ['3 Months', '6 Months', '1 Year', '2 Years', '3 Years', '5 Years', 'Lifetime']

interface Props {
  item: EquipmentItem | null
  onClose: () => void
  onSave: (data: EquipmentFormData) => void
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 11,
  fontWeight: 700,
  color: '#64748b',
  marginBottom: 6,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
}

export default function EquipmentModal({ item, onClose, onSave }: Props) {
  const [form, setForm] = useState({
    equipment_name: '',
    quantity: '',
    price: '',
    warranty_period: '1 Year',
  })
  const [focused, setFocused] = useState<string | null>(null)

  useEffect(() => {
    if (item) {
      setForm({
        equipment_name: item.equipment_name,
        quantity: String(item.quantity),
        price: String(item.price),
        warranty_period: item.warranty_period,
      })
    }
  }, [item])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      equipment_name: form.equipment_name,
      quantity: parseInt(form.quantity),
      price: parseFloat(form.price),
      warranty_period: form.warranty_period,
    })
  }

  const total = (parseFloat(form.price) || 0) * (parseInt(form.quantity) || 0)

  const fieldStyle = (name: string): React.CSSProperties => ({
    width: '100%',
    padding: '10px 14px',
    borderRadius: 9,
    border: `1.5px solid ${focused === name ? '#f59e0b' : '#e2e8f0'}`,
    background: focused === name ? '#fffdf5' : '#f8fafc',
    color: '#0f172a',
    fontSize: 14,
    fontFamily: 'inherit',
    outline: 'none',
    boxShadow: focused === name ? '0 0 0 3px rgba(245,158,11,0.12)' : 'none',
    transition: 'all 0.15s',
  })

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(15,23,42,0.4)',
      backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20,
      animation: 'fadeIn 0.2s ease',
    }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: translateY(0) } }
      `}</style>

      <div style={{
        background: '#ffffff',
        borderRadius: 18,
        border: '1px solid #e2e8f0',
        boxShadow: '0 24px 60px rgba(15,23,42,0.15), 0 8px 24px rgba(15,23,42,0.08)',
        width: '100%',
        maxWidth: 480,
        animation: 'slideUp 0.25s ease',
        overflow: 'hidden',
      }}>

        {/* Coloured top strip */}
        <div style={{
          height: 4,
          background: 'linear-gradient(90deg, #d97706 0%, #f59e0b 50%, #fbbf24 100%)',
        }} />

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 24px 18px',
          borderBottom: '1px solid #f1f5f9',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 11,
              background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
              border: '1px solid #fcd34d',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(217,119,6,0.2)',
            }}>
              <Wrench size={18} color="#b45309" />
            </div>
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', margin: 0, letterSpacing: '-0.2px' }}>
                {item ? 'Edit Equipment' : 'Register Equipment'}
              </h2>
              <p style={{ fontSize: 12, color: '#94a3b8', margin: '2px 0 0' }}>
                {item ? 'Update the equipment record' : 'Add a new equipment entry'}
              </p>
            </div>
          </div>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: 8,
            border: '1px solid #e2e8f0', background: '#f8fafc',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#94a3b8', transition: 'all 0.15s',
          }}>
            <X size={15} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: '22px 24px 24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Equipment Name */}
            <div>
              <label style={labelStyle}>Equipment Name</label>
              <input
                name="equipment_name"
                value={form.equipment_name}
                onChange={handleChange}
                required
                placeholder="e.g. Fridge, Scale, Cupboard..."
                style={fieldStyle('equipment_name')}
                onFocus={() => setFocused('equipment_name')}
                onBlur={() => setFocused(null)}
              />
            </div>

            {/* Quantity + Price */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={labelStyle}>Quantity</label>
                <input
                  name="quantity" type="number" min="0"
                  value={form.quantity} onChange={handleChange} required placeholder="0"
                  style={fieldStyle('quantity')}
                  onFocus={() => setFocused('quantity')} onBlur={() => setFocused(null)}
                />
              </div>
              <div>
                <label style={labelStyle}>Unit Price (Rs )</label>
                <input
                  name="price" type="number" step="0.01" min="0"
                  value={form.price} onChange={handleChange} required placeholder="0.00"
                  style={fieldStyle('price')}
                  onFocus={() => setFocused('price')} onBlur={() => setFocused(null)}
                />
              </div>
            </div>

            {/* Warranty Period */}
            <div>
              <label style={labelStyle}>
                <ShieldCheck size={11} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
                Warranty Period
              </label>
              <div style={{ position: 'relative' }}>
                <select
                  name="warranty_period"
                  value={form.warranty_period}
                  onChange={handleChange}
                  style={{
                    ...fieldStyle('warranty_period'),
                    appearance: 'none',
                    cursor: 'pointer',
                    paddingRight: 40,
                  }}
                  onFocus={() => setFocused('warranty_period')}
                  onBlur={() => setFocused(null)}
                >
                  {WARRANTY_OPTIONS.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                {/* Custom chevron */}
                <div style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  pointerEvents: 'none', color: '#94a3b8',
                }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>

              {/* Warranty chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                {WARRANTY_OPTIONS.map(opt => (
                  <button
                    key={opt} type="button"
                    onClick={() => setForm({ ...form, warranty_period: opt })}
                    style={{
                      padding: '4px 10px', borderRadius: 99, fontSize: 11, fontWeight: 600,
                      cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'inherit',
                      border: form.warranty_period === opt ? '1.5px solid #f59e0b' : '1.5px solid #e2e8f0',
                      background: form.warranty_period === opt ? '#fef3c7' : '#f8fafc',
                      color: form.warranty_period === opt ? '#b45309' : '#64748b',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Total Amount preview */}
            <div style={{
              background: 'linear-gradient(135deg, #fffbeb 0%, #fef9ec 100%)',
              border: '1.5px solid #fcd34d',
              borderRadius: 12,
              padding: '14px 18px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#92400e', textTransform: 'uppercase', letterSpacing: '0.07em', margin: 0 }}>
                  Total Amount
                </p>
                <p style={{ fontSize: 11, color: '#b45309', margin: '3px 0 0' }}>
                  {form.price || '0'} × {form.quantity || '0'} units
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 26, fontWeight: 800, color: '#d97706', letterSpacing: '-0.5px', fontFamily: 'Outfit, sans-serif' }}>
                  Rs {total.toFixed(2)}
                </span>
              </div>
            </div>

          </div>

          {/* Divider */}
          <div style={{ height: 1, background: '#f1f5f9', margin: '20px 0 18px' }} />

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" onClick={onClose} style={{
              flex: 1, padding: '11px 0', borderRadius: 10,
              border: '1.5px solid #e2e8f0', background: '#f8fafc',
              color: '#64748b', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s',
            }}>
              Cancel
            </button>
            <button type="submit" style={{
              flex: 2, padding: '11px 0', borderRadius: 10, border: 'none',
              background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
              color: '#ffffff', fontSize: 14, fontWeight: 700,
              cursor: 'pointer', fontFamily: 'inherit',
              boxShadow: '0 4px 14px rgba(217,119,6,0.35)',
              transition: 'all 0.15s',
              letterSpacing: '0.01em',
            }}>
              {item ? '✓  Save Changes' : '+ Add Equipment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}