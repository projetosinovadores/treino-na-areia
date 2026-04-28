import React from 'react'
import { useApp } from '../contexts/AppContext'

const itens = [
  { id: 'dashboard', icon: '🏠', label: 'Início' },
  { id: 'alunos',    icon: '👥', label: 'Alunos' },
  { id: 'presenca',  icon: '✅', label: 'Presença' },
  { id: 'financeiro',icon: '💰', label: 'Financeiro' },
  { id: 'planos',    icon: '⭐', label: 'Planos' },
]

const telaParaNav = {
  dashboard: 'dashboard', alunos: 'alunos', perfil: 'alunos',
  presenca: 'presenca', treino: 'dashboard',
  financeiro: 'financeiro', planos: 'planos',
}

export default function BottomNav() {
  const { tela, navegarPara } = useApp()
  const ativo = telaParaNav[tela] || 'dashboard'

  return (
    <nav style={{
      display: 'flex', background: 'var(--white)',
      borderTop: '1px solid var(--border)',
      padding: '8px 4px 20px', flexShrink: 0,
    }}>
      {itens.map(item => {
        const isAtivo = ativo === item.id
        return (
          <div key={item.id} onClick={() => navegarPara(item.id)} style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: 3, cursor: 'pointer',
            padding: '6px 4px', borderRadius: 8,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
              background: isAtivo ? 'var(--sand)' : 'transparent',
              transition: 'all 0.15s',
            }}>
              {item.icon}
            </div>
            <span style={{
              fontSize: 10, fontWeight: isAtivo ? 700 : 500,
              color: isAtivo ? 'var(--sand-dark)' : 'var(--muted)',
            }}>
              {item.label}
            </span>
          </div>
        )
      })}
    </nav>
  )
}
