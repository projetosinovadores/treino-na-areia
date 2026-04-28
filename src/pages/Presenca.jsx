import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Avatar, BtnPrimario } from '../components/UI'
import { diasSemana, mesesAbrev, hoje } from '../data/mockData'

const dataFormatada = `${diasSemana[hoje.getDay()]}, ${hoje.getDate()} de ${mesesAbrev[hoje.getMonth()]}`

export default function Presenca() {
  const { alunos, mostrarToast } = useApp()
  const [estados, setEstados] = useState({})

  const marcar = (id, tipo) => {
    setEstados(prev => ({ ...prev, [id]: prev[id] === tipo ? '' : tipo }))
  }

  const contar = (tipo) => Object.values(estados).filter(v => v === tipo).length

  const pbStyle = (ativo, tipo) => {
    const cores = { p: '#D1FAE5', f: '#FEE2E2', a: '#FEF3C7' }
    const bords = { p: '#10B981', f: '#EF4444', a: '#F59E0B' }
    return {
      width: 38, height: 38, borderRadius: 10,
      border: `1.5px solid ${ativo ? bords[tipo] : 'var(--border)'}`,
      background: ativo ? cores[tipo] : 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 17, cursor: 'pointer', transition: 'all 0.15s',
    }
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ background: 'var(--navy)', padding: '16px 20px', flexShrink: 0 }}>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{dataFormatada}</div>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: 18, fontWeight: 800, color: 'var(--white)', marginTop: 2 }}>
          Presença do dia
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
          {[['Presentes', 'p', 'var(--sand)'], ['Faltas', 'f', '#FCA5A5'], ['Atraso', 'a', '#FCD34D']].map(([label, tipo, cor]) => (
            <div key={tipo} style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
              {label}: <span style={{ fontWeight: 700, color: cor }}>{contar(tipo)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Lista */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {alunos.map(aluno => (
          <div key={aluno.id} style={{
            background: 'var(--white)', border: '1px solid var(--border)',
            borderRadius: 'var(--r)', padding: '12px 14px',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <Avatar iniciais={aluno.iniciais} cor={aluno.cor} size={40} />
            <div style={{ flex: 1, fontFamily: 'var(--font-head)', fontSize: 15, fontWeight: 700, color: 'var(--navy)' }}>
              {aluno.nome}
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {[['p', '✅'], ['f', '❌'], ['a', '⏰']].map(([tipo, icon]) => (
                <div key={tipo} onClick={() => marcar(aluno.id, tipo)} style={pbStyle(estados[aluno.id] === tipo, tipo)}>
                  {icon}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Botão salvar */}
      <div style={{ padding: 16, borderTop: '1px solid var(--border)', flexShrink: 0 }}>
        <BtnPrimario onClick={() => mostrarToast('✅ Presença salva com sucesso!')}>
          ✅ Salvar presença do dia
        </BtnPrimario>
      </div>
    </div>
  )
}
