'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import EquipmentTable from '@/components/equipment/EquipmentTable'
import EquipmentModal from '@/components/equipment/EquipmentModal'
import { Plus, Wrench, DollarSign, Search, RefreshCw, CheckCircle } from 'lucide-react'
import type { EquipmentItem, EquipmentFormData } from '@/types'

export default function EquipmentPage() {
  const [items, setItems] = useState<EquipmentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editItem, setEditItem] = useState<EquipmentItem | null>(null)
  const [search, setSearch] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)

  useEffect(() => { fetchItems() }, [])

  async function fetchItems() {
    setLoading(true)
    const { data, error } = await supabase
      .from('equipment')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error) setItems(data as EquipmentItem[] || [])
    setLoading(false)
  }

  async function handleSave(form: EquipmentFormData) {
    if (editItem) {
      await supabase.from('equipment').update(form).eq('id', editItem.id)
    } else {
      await supabase.from('equipment').insert([form])
    }
    setShowModal(false)
    setEditItem(null)
    fetchItems()
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this equipment?')) return
    await supabase.from('equipment').delete().eq('id', id)
    fetchItems()
  }

  const filtered = items.filter(i =>
    i.equipment_name.toLowerCase().includes(search.toLowerCase())
  )

  const totalValue = items.reduce((s, i) => s + Number(i.total_amount || 0), 0)
  const totalUnits = items.reduce((s, i) => s + Number(i.quantity || 0), 0)

  const stats = [
    {
      label: 'Equipment Types',
      value: items.length.toString(),
      sub: 'registered',
      icon: Wrench,
      bg: 'var(--accent-amber-light)',
      color: 'var(--accent-amber)',
      border: '#fde68a',
    },
    {
      label: 'Total Units',
      value: totalUnits.toString(),
      sub: 'in service',
      icon: CheckCircle,
      bg: '#f0fdf4',
      color: '#16a34a',
      border: '#bbf7d0',
    },
    {
      label: 'Total Value',
      value: `Rs ${totalValue.toFixed(2)}`,
      sub: 'equipment worth',
      icon: DollarSign,
      bg: '#fdf4ff',
      color: '#9333ea',
      border: '#e9d5ff',
    },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <div style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: 'var(--accent-amber-light)',
              border: '1px solid #fde68a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Wrench size={18} color="var(--accent-amber)" />
            </div>

            <h1 className="font-display" style={{
              fontSize: 22,
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.3px'
            }}>
              Equipment Management
            </h1>
          </div>

          <p style={{
            fontSize: 13,
            color: 'var(--text-muted)',
            marginLeft: 48
          }}>
            Track equipment, pricing and warranty periods
          </p>
        </div>

        <button
          onClick={() => { setEditItem(null); setShowModal(true) }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 20px',
            borderRadius: 10,
            border: 'none',
            background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
            color: 'white',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(217,119,6,0.35)',
          }}
        >
          <Plus size={16} />
          Add Equipment
        </button>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 14
      }}>
        {stats.map(({ label, value, sub, icon: Icon, bg, color, border }) => (
          <div key={label} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 12,
            padding: '18px 20px',
            boxShadow: 'var(--shadow-sm)',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 14
            }}>
              <span style={{
                fontSize: 11,
                fontWeight: 700,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em'
              }}>
                {label}
              </span>

              <div style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: bg,
                border: `1px solid ${border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Icon size={14} color={color} />
              </div>
            </div>

            <p className="font-display" style={{
              fontSize: 22,
              fontWeight: 700,
              color: 'var(--text-primary)'
            }}>
              {value}
            </p>

            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>
              {sub}
            </p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          background: 'var(--surface)',
          border: `1.5px solid ${searchFocused ? '#f59e0b' : 'var(--border)'}`,
          borderRadius: 10,
          padding: '0 14px'
        }}>
          <Search size={15} color="var(--text-muted)" />

          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search equipment..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: 14,
              padding: '11px 0'
            }}
          />

          {search && (
            <button onClick={() => setSearch('')}>✕</button>
          )}
        </div>

        <button onClick={fetchItems} style={{
          width: 42,
          height: 42,
          borderRadius: 10,
          border: '1px solid var(--border)',
          background: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <RefreshCw size={15} />
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading equipment...</p>
      ) : (
        <EquipmentTable
          items={filtered}
          onEdit={(item) => { setEditItem(item); setShowModal(true) }}
          onDelete={handleDelete}
        />
      )}

      {showModal && (
        <EquipmentModal
          item={editItem}
          onClose={() => { setShowModal(false); setEditItem(null) }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}