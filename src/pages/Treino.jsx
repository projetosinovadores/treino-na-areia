import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { BtnPrimario } from '../components/UI'
import { diasSemana, hoje } from '../data/mockData'

export default function Treino() {
  const { mostrarToast } = useApp()
  const [tipo, setTipo] = useState('Misto')
  const [nivel, setNivel] = useState('Intermediário')
  const [checks, setChecks] = useState({ aquecimento: true, fundamentos: true, jogo: false, encerramento: false })
  const [obs, setObs] = useState('')

  const toggleCheck = (k) => setChecks(prev => ({ ...prev, [k]: !prev[k] }))

  const SegControl = ({ opts, value, onChange }) => (
    <div style={{ display: 'flex', gap: 1, background: 'var(--off)', borderRadius: 10, padding: 3 }}>
      {opts.map(o => (
        <button key={o} onClick={() => onChange(o)} style={{
          flex: 1, padding: '9px 6px', border: 'none', borderRadius: 8,
          background: value === o ? 'var(--white)' : 'transparent',
          fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: value === o ? 700 : 500,
          color: value === o ? 'var(--navy)' : 'var(--muted)',
          cursor: 'pointer', transition: 'all 0.15s',
          boxShadow: value === o ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
        }}>
          {o}
        </button>
      ))}
    </div>
  )

  const checkItems = [
    { key: 'aquecimento', icon: '🔥', label: 'Aquecimento' },
    { key: 'fundamentos', icon: '🏐', label: 'Fundamentos' },
    { key: 'jogo', icon: '⚡', label: 'Jogo' },
    { key: 'encerramento', icon: '🎯', label: 'Encerramento' },
  ]

  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 16 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%)', padding: '16px 20px' }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>📋 Registro do treino</div>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: 18, fontWeight: 800, color: 'var(--white)', marginTop: 2 }}>
          {diasSemana[hoje.getDay()]}, {hoje.getDate()}
        </div>
      </div>

      {/* Formulário */}
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-head)', fontSize: 12, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>
            Tipo de treino
          </div>
          <SegControl opts={['Fundamentos', 'Misto', 'Jogo']} value={tipo} onChange={setTipo} />
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-head)', fontSize: 12, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>
            Nível da turma
          </div>
          <SegControl opts={['Iniciante', 'Intermediário', 'Avançado']} value={nivel} onChange={setNivel} />
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-head)', fontSize: 12, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>
            Checklist
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {checkItems.map(({ key, icon, label }) => (
              <div key={key} onClick={() => toggleCheck(key)} style={{
                background: checks[key] ? 'var(--sand-light)' : 'var(--off)',
                border: `1.5px solid ${checks[key] ? 'var(--sand)' : 'var(--border)'}`,
                borderRadius: 10, padding: 12,
                display: 'flex', alignItems: 'center', gap: 8,
                cursor: 'pointer', transition: 'all 0.15s',
              }}>
                <span style={{ fontSize: 18 }}>{icon}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy)' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-head)', fontSize: 12, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>
            Observações livres
          </div>
          <textarea
            value={obs}
            onChange={e => setObs(e.target.value)}
            placeholder="Notas do treino, destaques, ajustes..."
            rows={3}
            style={{
              width: '100%', background: 'var(--off)',
              border: '1px solid var(--border)', borderRadius: 10,
              padding: 12, fontSize: 14, color: 'var(--txt)',
              resize: 'none', outline: 'none',
            }}
          />
        </div>

        <BtnPrimario onClick={() => mostrarToast('📋 Treino registrado!')}>
          💾 Salvar treino do dia
        </BtnPrimario>
      </div>
    </div>
  )
}
