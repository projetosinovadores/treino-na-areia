import React from 'react'
import { useApp } from '../contexts/AppContext'
import { BtnPrimario, BtnSecundario } from '../components/UI'

const planos = [
  {
    id: 'basico',
    icon: '🥉', nome: 'Básico', preco: 'Grátis',
    features: ['Cadastro de alunos', 'Controle de presença', 'Treino do dia', 'Até 20 alunos'],
    recomendado: false,
    link: null
  },
  {
    id: 'premium',
    icon: '🥇', nome: 'Premium', preco: '49,90',
    features: ['Tudo do Básico', 'Financeiro completo', 'Relatórios e análises', 'Exportação PDF', 'Alunos ilimitados'],
    recomendado: true,
    link: 'https://wa.me/5500000000000?text=Ol%C3%A1%21+Quero+assinar+o+Plano+Premium+do+Treino+na+Areia.'
  },
]

export default function Planos() {
  const { mostrarToast } = useApp()

  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 24 }}>
      {/* Header */}
      <div style={{ background: 'var(--navy)', padding: 20, textAlign: 'center' }}>
        <div style={{
          display: 'inline-block', background: 'var(--sand)', color: 'var(--navy)',
          fontSize: 11, fontWeight: 800, padding: '3px 10px', borderRadius: 10, marginBottom: 8,
        }}>
          7 DIAS GRÁTIS
        </div>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: 22, fontWeight: 800, color: 'var(--white)' }}>
          Escolha seu plano
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 6 }}>
          Gerencie seus alunos como profissional
        </div>
      </div>

      {/* Trial badge */}
      <div style={{ margin: '16px 16px 0', background: 'var(--sand-light)', border: '1px solid rgba(245,166,35,0.4)', borderRadius: 12, padding: '12px 16px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: 14, fontWeight: 700, color: 'var(--sand-dark)' }}>
          🎁 Experimente 7 dias grátis
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
          Sem cobrar cartão. Cancele quando quiser.
        </div>
      </div>

      {/* Planos */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {planos.map(p => (
          <div key={p.nome} style={{
            border: `2px solid ${p.recomendado ? 'var(--sand)' : 'var(--border)'}`,
            background: p.recomendado ? 'var(--sand-light)' : 'var(--white)',
            borderRadius: 16, padding: 18,
            position: 'relative', transition: 'all 0.15s',
          }}>
            {p.recomendado && (
              <div style={{
                position: 'absolute', top: 14, right: 14,
                background: 'var(--sand)', color: 'var(--navy)',
                fontSize: 10, fontWeight: 800, padding: '3px 8px', borderRadius: 8,
              }}>
                RECOMENDADO
              </div>
            )}
            <div style={{ fontFamily: 'var(--font-head)', fontSize: 16, fontWeight: 800, color: 'var(--navy)' }}>
              {p.icon} {p.nome}
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, margin: '6px 0' }}>
              <span style={{ fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800, color: 'var(--navy)' }}>
                R${p.preco.split(',')[0]}
              </span>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>,{p.preco.split(',')[1]}/mês</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 10 }}>
              {p.features.map(f => (
                <div key={f} style={{ fontSize: 13, color: 'var(--navy)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>✅</span> {f}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14 }}>
              {p.id === 'basico' ? (
                <BtnSecundario onClick={() => mostrarToast('Você já está no Plano Básico.')}>
                  Seu Plano Atual
                </BtnSecundario>
              ) : (
                <BtnPrimario onClick={() => {
                  mostrarToast(`Redirecionando para assinatura do plano ${p.nome}...`)
                  if (p.link) window.open(p.link, '_blank')
                }}>
                  Assinar {p.nome} — R${p.preco}
                </BtnPrimario>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
