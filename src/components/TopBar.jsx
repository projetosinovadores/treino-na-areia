import React from 'react'
import { useApp } from '../contexts/AppContext'

const subtitulos = {
  dashboard:   'Olá, Professor João 👋',
  alunos:      'Seus alunos',
  perfil:      'Perfil do aluno',
  presenca:    'Marcar presença',
  treino:      'Registrar treino',
  financeiro:  'Cobranças e pagamentos',
  planos:      'Planos de assinatura',
}

export default function TopBar() {
  const { tela, navegarPara, alunoSelecionado } = useApp()
  const mostraBotaoVoltar = tela === 'perfil'

  return (
    <div style={{
      background: 'var(--navy)', padding: '16px 20px 12px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {mostraBotaoVoltar && (
          <button onClick={() => navegarPara('alunos')} style={{
            background: 'transparent', border: 'none',
            color: 'rgba(255,255,255,0.7)', fontSize: 20, cursor: 'pointer',
            padding: 0, lineHeight: 1,
          }}>←</button>
        )}
        <div>
          <div style={{
            fontFamily: 'var(--font-head)', fontSize: 18, fontWeight: 800, color: 'var(--white)',
          }}>
            <span style={{ color: 'var(--sand)' }}>Treino</span> na Areia
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 1 }}>
            {subtitulos[tela] || ''}
          </div>
        </div>
      </div>
      <div style={{
        width: 38, height: 38, borderRadius: '50%',
        background: 'var(--sand)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: 14,
        color: 'var(--navy)', cursor: 'pointer',
      }}>
        JO
      </div>
    </div>
  )
}
