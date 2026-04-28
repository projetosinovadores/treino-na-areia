import React from 'react'
import { useApp } from '../contexts/AppContext'

export default function Toast() {
  const { toast } = useApp()
  return (
    <div style={{
      position: 'fixed', bottom: 90, left: '50%',
      transform: `translateX(-50%) translateY(${toast.show ? 0 : 20}px)`,
      background: 'var(--navy)', color: 'var(--white)',
      padding: '12px 20px', borderRadius: 12,
      fontSize: 14, fontWeight: 500,
      opacity: toast.show ? 1 : 0,
      transition: 'all 0.3s', pointerEvents: 'none',
      whiteSpace: 'nowrap', zIndex: 300,
      boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
    }}>
      {toast.msg}
    </div>
  )
}
