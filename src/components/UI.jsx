import React from 'react'

const corMap = {
  blue:   { bg: '#DBEAFE', txt: '#1E40AF' },
  green:  { bg: '#D1FAE5', txt: '#065F46' },
  yellow: { bg: '#FEF3C7', txt: '#92400E' },
  red:    { bg: '#FEE2E2', txt: '#991B1B' },
}

export function Avatar({ iniciais, cor, size = 44 }) {
  const { bg, txt } = corMap[cor] || corMap.blue
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: bg, color: txt,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-head)', fontWeight: 800,
      fontSize: size * 0.32, flexShrink: 0,
    }}>
      {iniciais}
    </div>
  )
}

export function Badge({ children, variant = 'blue' }) {
  const styles = {
    blue:   { bg: '#DBEAFE', txt: '#1E40AF' },
    green:  { bg: '#D1FAE5', txt: '#065F46' },
    yellow: { bg: '#FEF3C7', txt: '#92400E' },
    red:    { bg: '#FEE2E2', txt: '#991B1B' },
    gray:   { bg: '#F3F4F6', txt: '#6B7280' },
  }
  const s = styles[variant] || styles.blue
  return (
    <span style={{
      background: s.bg, color: s.txt,
      fontSize: 10, fontWeight: 700,
      padding: '2px 8px', borderRadius: 10,
      display: 'inline-block',
    }}>
      {children}
    </span>
  )
}

export function BtnPrimario({ children, onClick, style = {} }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', background: 'var(--sand)', border: 'none',
      borderRadius: 'var(--r)', padding: '15px 16px',
      fontFamily: 'var(--font-head)', fontSize: 15, fontWeight: 700,
      color: 'var(--navy)', cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      transition: 'all 0.15s', ...style,
    }}
      onMouseEnter={e => { e.target.style.background = 'var(--sand-dark)'; e.target.style.color = 'var(--white)' }}
      onMouseLeave={e => { e.target.style.background = 'var(--sand)'; e.target.style.color = 'var(--navy)' }}
    >
      {children}
    </button>
  )
}

export function BtnSecundario({ children, onClick, style = {} }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', background: 'transparent',
      border: '1.5px solid var(--sand)', borderRadius: 'var(--r)',
      padding: '14px 16px',
      fontFamily: 'var(--font-head)', fontSize: 15, fontWeight: 700,
      color: 'var(--sand-dark)', cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      transition: 'all 0.15s', ...style,
    }}>
      {children}
    </button>
  )
}

export function SectionTitle({ children }) {
  return (
    <div style={{
      fontFamily: 'var(--font-head)', fontSize: 15, fontWeight: 700,
      color: 'var(--navy)', padding: '4px 16px 8px',
    }}>
      {children}
    </div>
  )
}

export function Card({ children, onClick, style = {} }) {
  return (
    <div onClick={onClick} style={{
      background: 'var(--white)', border: '1px solid var(--border)',
      borderRadius: 'var(--r)', padding: '14px',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'all 0.15s', ...style,
    }}
      onMouseEnter={onClick ? e => e.currentTarget.style.borderColor = 'var(--sand)' : undefined}
      onMouseLeave={onClick ? e => e.currentTarget.style.borderColor = 'var(--border)' : undefined}
    >
      {children}
    </div>
  )
}

export function NivelBadge({ nivel }) {
  const v = nivel === 'Avançado' ? 'green' : nivel === 'Intermediário' ? 'blue' : 'yellow'
  return <Badge variant={v}>{nivel}</Badge>
}
