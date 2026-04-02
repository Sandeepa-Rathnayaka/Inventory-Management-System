'use client'

import { Pencil, Trash2, Shield, Wrench, AlertCircle } from 'lucide-react'
import type { EquipmentItem } from '@/types'

interface Props {
  items: EquipmentItem[]
  onEdit: (item: EquipmentItem) => void
  onDelete: (id: string) => void
}

const warrantyColor = (period: string): { bg: string; text: string; border: string } => {
  if (period === 'Lifetime') return { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' }
  if (period.includes('Year') || period.includes('Years')) return { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' }
  return { bg: '#fefce8', text: '#a16207', border: '#fde68a' }
}

export default function EquipmentTable({ items, onEdit, onDelete }: Props) {
  if (items.length === 0) {
    return (
      <div style={{
        background: '#ffffff', border: '1px solid #e2e8f0',
        borderRadius: 16, padding: '72px 0', textAlign: 'center',
        boxShadow: '0 1px 4px rgba(15,23,42,0.06)',
      }}>
        <div style={{
          width: 60, height: 60, borderRadius: 16,
          background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
          border: '1px solid #fcd34d',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 18px',
          boxShadow: '0 4px 12px rgba(217,119,6,0.15)',
        }}>
          <Wrench size={26} color="#b45309" />
        </div>
        <p style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', margin: '0 0 6px', fontFamily: 'Outfit, sans-serif' }}>
          No equipment registered
        </p>
        <p style={{ fontSize: 13, color: '#94a3b8', margin: 0 }}>
          Click "Add Equipment" to register your first item
        </p>
      </div>
    )
  }

  const grandTotal = items.reduce((s, i) => s + Number(i.total_amount), 0)
  const totalUnits = items.reduce((s, i) => s + Number(i.quantity), 0)
  const headers = ['Equipment', 'Qty', 'Unit Price', 'Total Value', 'Warranty', 'Actions']

  return (
    <div style={{
      background: '#ffffff', borderRadius: 16,
      border: '1px solid #e2e8f0',
      boxShadow: '0 1px 4px rgba(15,23,42,0.06)',
      overflow: 'hidden',
    }}>

      {/* Table info bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 20px',
        borderBottom: '1px solid #f1f5f9',
        background: '#fafbfd',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Wrench size={14} color="#d97706" />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>
            {items.length} Equipment Type{items.length !== 1 ? 's' : ''}
          </span>
          <span style={{
            padding: '2px 8px', borderRadius: 99,
            background: '#fef3c7', color: '#b45309',
            fontSize: 11, fontWeight: 700, border: '1px solid #fde68a',
          }}>
            {totalUnits} units total
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <AlertCircle size={13} color="#94a3b8" />
          <span style={{ fontSize: 12, color: '#94a3b8' }}>
            Grand Total:
            <strong style={{ color: '#059669', marginLeft: 4, fontSize: 13, fontFamily: 'Outfit, sans-serif' }}>
              Rs {grandTotal.toFixed(2)}
            </strong>
          </span>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
              {headers.map(h => (
                <th key={h} style={{
                  padding: '11px 18px', textAlign: 'left',
                  fontSize: 10, fontWeight: 800, color: '#94a3b8',
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                  whiteSpace: 'nowrap',
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => {
              const wColor = warrantyColor(item.warranty_period)
              return (
                <tr
                  key={item.id}
                  style={{
                    borderBottom: i < items.length - 1 ? '1px solid #f1f5f9' : 'none',
                    transition: 'background 0.12s',
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = '#fffdf5'}
                  onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = 'transparent'}
                >
                  {/* Equipment name */}
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 10,
                        background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
                        border: '1px solid #fcd34d',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 2px 6px rgba(217,119,6,0.12)',
                      }}>
                        <Wrench size={15} color="#b45309" />
                      </div>
                      <div>
                        <p style={{ fontSize: 14, fontWeight: 600, color: '#0f172a', margin: 0 }}>
                          {item.equipment_name}
                        </p>
                        
                      </div>
                    </div>
                  </td>

                  {/* Qty */}
                  <td style={{ padding: '14px 18px' }}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      minWidth: 36, padding: '5px 12px', borderRadius: 99,
                      background: '#fef3c7', color: '#b45309',
                      fontSize: 13, fontWeight: 700,
                      border: '1px solid #fde68a',
                      fontFamily: 'Outfit, sans-serif',
                    }}>
                      {item.quantity}
                    </span>
                  </td>

                  {/* Unit Price */}
                  <td style={{ padding: '14px 18px' }}>
                    <span style={{ fontSize: 14, color: '#475569', fontWeight: 500 }}>
                      Rs {Number(item.price).toFixed(2)}
                    </span>
                  </td>

                  {/* Total Value */}
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      background: '#f0fdf4', border: '1px solid #bbf7d0',
                      borderRadius: 8, padding: '4px 10px',
                    }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#059669', fontFamily: 'Outfit, sans-serif' }}>
                        Rs {Number(item.total_amount).toFixed(2)}
                      </span>
                    </div>
                  </td>

                  {/* Warranty */}
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      background: wColor.bg, border: `1px solid ${wColor.border}`,
                      borderRadius: 8, padding: '5px 10px',
                    }}>
                      <Shield size={12} color={wColor.text} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: wColor.text }}>
                        {item.warranty_period}
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        onClick={() => onEdit(item)}
                        title="Edit"
                        style={{
                          width: 32, height: 32, borderRadius: 8,
                          border: '1px solid #e2e8f0', background: '#f8fafc',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', color: '#64748b', transition: 'all 0.15s',
                        }}
                        onMouseEnter={e => {
                          const b = e.currentTarget as HTMLButtonElement
                          b.style.background = '#fef3c7'; b.style.borderColor = '#fcd34d'; b.style.color = '#b45309'
                        }}
                        onMouseLeave={e => {
                          const b = e.currentTarget as HTMLButtonElement
                          b.style.background = '#f8fafc'; b.style.borderColor = '#e2e8f0'; b.style.color = '#64748b'
                        }}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => onDelete(item.id)}
                        title="Delete"
                        style={{
                          width: 32, height: 32, borderRadius: 8,
                          border: '1px solid #e2e8f0', background: '#f8fafc',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer', color: '#64748b', transition: 'all 0.15s',
                        }}
                        onMouseEnter={e => {
                          const b = e.currentTarget as HTMLButtonElement
                          b.style.background = '#fef2f2'; b.style.borderColor = '#fecaca'; b.style.color = '#dc2626'
                        }}
                        onMouseLeave={e => {
                          const b = e.currentTarget as HTMLButtonElement
                          b.style.background = '#f8fafc'; b.style.borderColor = '#e2e8f0'; b.style.color = '#64748b'
                        }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Footer summary row */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)',
        borderTop: '2px solid #f1f5f9',
        background: '#fafbfd',
      }}>
        
        
        </div>

    </div>
  )
}