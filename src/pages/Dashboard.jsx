import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { SectionTitle } from '../components/UI'
import { diasSemana, mesesAbrev, hoje } from '../data/mockData'

const dataFormatada = `${diasSemana[hoje.getDay()]}, ${hoje.getDate()} de ${mesesAbrev[hoje.getMonth()]} ${hoje.getFullYear()}`

const checklistInicial = [
  { id: 1, label: 'Aquecimento (15 min)', done: true },
  { id: 2, label: 'Fundamentos — manchete e toque', done: true },
  { id: 3, label: 'Situação de jogo (3x3)', done: false },
  { id: 4, label: 'Encerramento e feedback', done: false },
]

export default function Dashboard() {
  const { navegarPara, mostrarToast, alunos } = useApp()
  const [checklist, setChecklist] = useState(checklistInicial)

  const totalAlunos = alunos.length
  const pendentes = alunos.filter(a => a.status === 'Pendente').length
  const totalRecebido = alunos.filter(a => a.status === 'Pago').reduce((s, a) => s + a.valor, 0)

  const toggleCheck = (id) => {
    setChecklist(prev => prev.map(c => c.id === id ? { ...c, done: !c.done } : c))
  }

  const statCards = [
    { icon: '👥', num: totalAlunos, label: 'Alunos ativos', badge: '+2 esse mês', badgeColor: '#D1FAE5', badgeTxt: '#065F46', tela: 'alunos' },
    { icon: '✅', num: 18, label: 'Presença hoje', badge: '75% presença', badgeColor: '#DBEAFE', badgeTxt: '#1E40AF', tela: 'presenca' },
    { icon: '💰', num: `R$${totalRecebido}`, label: 'Recebido no mês', badge: `${pendentes} pendentes`, badgeColor: '#FEF3C7', badgeTxt: '#92400E', tela: 'financeiro' },
    { icon: '📋', num: 'Misto', label: 'Treino de hoje', badge: 'Registrado', badgeColor: '#D1FAE5', badgeTxt: '#065F46', tela: 'treino' },
  ]

  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 16 }}>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%)', padding: '20px' }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>{dataFormatada}</div>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: 22, fontWeight: 800, color: 'var(--white)', lineHeight: 1.2 }}>
          Pronto para<br />treinar hoje? <span style={{ color: 'var(--sand)' }}>🔥</span>
        </div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: 'rgba(255,255,255,0.1)', borderRadius: 20,
          padding: '4px 10px', fontSize: 12, marginTop: 10,
          color: 'rgba(255,255,255,0.8)',
        }}>
          ☀️ Quadra livre às 8h
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: 16 }}>
        {statCards.map((c, i) => (
          <div key={i} onClick={() => navegarPara(c.tela)} style={{
            background: 'var(--white)', border: '1px solid var(--border)',
            borderRadius: 'var(--r)', padding: 14, cursor: 'pointer',
            transition: 'all 0.15s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--sand)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <div style={{ fontSize: 22, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontFamily: 'var(--font-head)', fontSize: 24, fontWeight: 800, color: 'var(--navy)' }}>{c.num}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{c.label}</div>
            <div style={{
              display: 'inline-block', fontSize: 10, fontWeight: 700,
              padding: '2px 7px', borderRadius: 10, marginTop: 4,
              background: c.badgeColor, color: c.badgeTxt,
            }}>
              {c.badge}
            </div>
          </div>
        ))}
      </div>

      {/* Checklist */}
      <SectionTitle>Checklist do dia</SectionTitle>
      <div style={{ margin: '0 16px 16px', background: 'var(--sand-light)', border: '1px solid rgba(245,166,35,0.3)', borderRadius: 'var(--r)', padding: 16 }}>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: 14, fontWeight: 700, color: 'var(--sand-dark)', marginBottom: 12 }}>
          📅 Treino do dia — {diasSemana[hoje.getDay()]}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {checklist.map(item => (
            <div key={item.id} onClick={() => toggleCheck(item.id)} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
              <div style={{
                width: 22, height: 22, borderRadius: 6,
                border: `2px solid var(--sand)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, color: 'var(--white)',
                background: item.done ? 'var(--sand)' : 'transparent',
                transition: 'all 0.15s', flexShrink: 0,
              }}>
                {item.done ? '✓' : ''}
              </div>
              <span style={{ fontSize: 14, color: item.done ? 'var(--muted)' : 'var(--navy)', textDecoration: item.done ? 'line-through' : 'none' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Ações rápidas */}
      <SectionTitle>Ações rápidas</SectionTitle>
      <div style={{ padding: '0 16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {[
          { icon: '✅', label: 'Marcar\nPresença', tela: 'presenca', sand: true },
          { icon: '💬', label: 'Cobrar\nWhatsApp', tela: 'financeiro', sand: false },
          { icon: '👤', label: 'Novo\nAluno', tela: 'alunos', sand: false },
          { icon: '⭐', label: 'Ver\nPlanos', tela: 'planos', sand: false },
        ].map((a, i) => (
          <button key={i} onClick={() => navegarPara(a.tela)} style={{
            background: a.sand ? 'var(--sand)' : 'var(--navy)',
            color: a.sand ? 'var(--navy)' : 'var(--white)',
            border: 'none', borderRadius: 'var(--r)',
            padding: '14px 12px', display: 'flex', alignItems: 'center', gap: 10,
            cursor: 'pointer', fontSize: 13, fontWeight: 500, textAlign: 'left',
            transition: 'all 0.15s',
          }}>
            <span style={{ fontSize: 20 }}>{a.icon}</span>
            <span style={{ whiteSpace: 'pre-line', lineHeight: 1.3 }}>{a.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
