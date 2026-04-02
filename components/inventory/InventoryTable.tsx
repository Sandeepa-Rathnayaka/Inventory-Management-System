'use client'

import { Pencil, Trash2, Package } from 'lucide-react'
import type { InventoryItem } from '@/types'

interface Props {
  items: InventoryItem[]
  onEdit: (item: InventoryItem) => void
  onDelete: (id: string) => void
}

export default function InventoryTable({ items, onEdit, onDelete }: Props) {
  if (items.length === 0) {
    return (
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 14, padding: '64px 0', textAlign: 'center',
        boxShadow: 'var(--shadow-sm)',
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: 14,
          background: 'var(--surface-2)', border: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 16px',
        }}>
          <Package size={24} color="var(--text-muted)" />
        </div>
        <p className="font-display" style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>
          No inventory items yet
        </p>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6 }}>
          Click "Add Item" to get started
        </p>
      </div>
    )
  }

  const headers = ['Item Name', 'Weight (kg)', 'Quantity', 'Unit Price', 'Total Amount', 'Actions']

  return (
    <div style={{
      background: 'var(--surface)', borderRadius: 14,
      border: '1px solid var(--border)',
      boxShadow: 'var(--shadow-sm)', overflow: 'hidden',
    }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--surface-2)', borderBottom: '1px solid var(--border)' }}>
              {headers.map(h => (
                <th key={h} style={{
                  padding: '12px 18px', textAlign: 'left',
                  fontSize: 11, fontWeight: 700,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase', letterSpacing: '0.06em',
                  whiteSpace: 'nowrap',
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={item.id} className="table-row-hover" style={{
                borderBottom: i < items.length - 1 ? '1px solid var(--border-light)' : 'none',
                transition: 'background 0.15s',
                animation: `fadeUp 0.3s ease Rs {i * 40}ms both`,
              }}>
                <td style={{ padding: '14px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8,
                      background: 'var(--accent-blue-light)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Package size={14} color="var(--accent-blue)" />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                      {item.item_name}
                    </span>
                  </div>
                </td>
                <td style={{ padding: '14px 18px', fontSize: 14, color: 'var(--text-secondary)' }}>
                  {Number(item.weight).toFixed(2)} kg
                </td>
                <td style={{ padding: '14px 18px' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center',
                    padding: '4px 12px', borderRadius: 99,
                    background: '#eff6ff', color: '#1d4ed8',
                    fontSize: 13, fontWeight: 600,
                    border: '1px solid #bfdbfe',
                  }}>
                    {item.quantity}
                  </span>
                </td>
                <td style={{ padding: '14px 18px', fontSize: 14, color: 'var(--text-secondary)' }}>
                  Rs {Number(item.price).toFixed(2)}
                </td>
                <td style={{ padding: '14px 18px' }}>
                  <span className="font-display" style={{
                    fontSize: 15, fontWeight: 700, color: 'var(--accent-green)',
                  }}>
                    Rs {Number(item.total_amount).toFixed(2)}
                  </span>
                </td>
                <td style={{ padding: '14px 18px' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={() => onEdit(item)} style={{
                      width: 32, height: 32, borderRadius: 8,
                      border: '1px solid var(--border)',
                      background: 'var(--surface)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', color: 'var(--text-secondary)',
                      transition: 'all 0.15s',
                    }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-blue-light)'
                        ;(e.currentTarget as HTMLButtonElement).style.borderColor = '#bfdbfe'
                        ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--accent-blue)'
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface)'
                        ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'
                        ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)'
                      }}
                    >
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => onDelete(item.id)} style={{
                      width: 32, height: 32, borderRadius: 8,
                      border: '1px solid var(--border)',
                      background: 'var(--surface)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', color: 'var(--text-secondary)',
                      transition: 'all 0.15s',
                    }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-red-light)'
                        ;(e.currentTarget as HTMLButtonElement).style.borderColor = '#fecaca'
                        ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--accent-red)'
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'var(--surface)'
                        ;(e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'
                        ;(e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)'
                      }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div style={{
        padding: '12px 18px',
        borderTop: '1px solid var(--border-light)',
        background: 'var(--surface-2)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          {items.length} item{items.length !== 1 ? 's' : ''} total
        </span>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          Grand Total:{' '}
          <strong style={{ color: 'var(--accent-green)', fontSize: 13 }}>
            Rs {items.reduce((s, i) => s + Number(i.total_amount), 0).toFixed(2)}
          </strong>
        </span>
      </div>
    </div>
  )
}