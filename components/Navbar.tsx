'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Package, Wrench, Layers } from 'lucide-react'

interface NavLink { href: string; label: string; icon: React.ElementType }

const links: NavLink[] = [
  { href: '/inventory', label: 'Inventory', icon: Package },
  { href: '/equipment', label: 'Equipment', icon: Wrench },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header style={{
      background: 'linear-gradient(135deg, #0f1c3f 0%, #1a2f6e 100%)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      boxShadow: '0 2px 16px rgba(15,28,63,0.45)',
      position: 'sticky', top: 0, zIndex: 50,
    }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          }}>
            <Layers size={18} color="white" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="font-display font-bold" style={{
              color: '#ffffff',
              letterSpacing: '0.02em',
              fontSize: 16,
            }}>
              RATHNAYAKA
            </span>
            <span style={{
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: '#cbd5f5',
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.08em',
              padding: '3px 8px',
              borderRadius: 6,
            }}>
              STORES
            </span>
          </div>
        </div>

        {/* Nav tabs */}
        <nav style={{
          display: 'flex', gap: 4,
          background: 'rgba(0,0,0,0.2)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 11, padding: 4,
        }}>
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname === href
            return (
              <Link key={href} href={href} style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '7px 18px', borderRadius: 8,
                fontSize: 13, fontWeight: active ? 600 : 500,
                textDecoration: 'none',
                transition: 'all 0.2s',
                background: active ? 'rgba(255,255,255,0.15)' : 'transparent',
                color: active ? '#ffffff' : 'rgba(255,255,255,0.6)',
                boxShadow: active ? '0 2px 8px rgba(0,0,0,0.2)' : 'none',
                border: active ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent',
              }}>
                <Icon size={14} />
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Right — avatar */}
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(255,255,255,0.15)',
          border: '1.5px solid rgba(255,255,255,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700, color: '#ffffff',
          cursor: 'pointer', letterSpacing: '0.02em',
        }}>
          R
        </div>

      </div>
    </header>
  )
}