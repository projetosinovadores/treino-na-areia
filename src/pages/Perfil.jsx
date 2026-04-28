import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Avatar, NivelBadge, BtnPrimario, BtnSecundario } from '../components/UI'

const abas = ['Dados', 'Presença', 'Evolução']

export default function Perfil() {
  const { alunoSelecionado: a, mostrarToast, abrirWhatsApp } = useApp()
  const [aba, setAba] = useState(0)
  const [nota, setNota] = useState('')

  if (!a) return null

  const handleWhatsApp = (tipo) => {
    const msgs = {
      cobrar: 'Fala, tudo bem? Seu pagamento do treino está pendente 👍 me chama pra regularizar.',
      lembrete: 'Hoje tem treino 🔥 bora!',
      reativacao: 'Sumiu! Bora voltar pros treinos essa semana 🔥',
    }
    abrirWhatsApp(a.telefone, msgs[tipo])
    mostrarToast('💬 Abrindo WhatsApp...')
  }

  const corDot = { p: { bg: '#D1FAE5', txt: '#065F46', label: 'P' }, f: { bg: '#FEE2E2', txt: '#991B1B', label: 'F' }, a: { bg: '#FEF3C7', txt: '#92400E', label: 'A' }, n: { bg: '#F3F4F6', txt: '#D1D5DB', label: '' } }

  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 16 }}>
      {/* Hero */}
      <div style={{ background: 'var(--navy)', padding: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
        <Avatar iniciais={a.iniciais} cor={a.cor} size={56} />
        <div>
          <div style={{ fontFamily: 'var(--font-head)', fontSize: 20, fontWeight: 800, color: 'var(--white)' }}>{a.nome}</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 3 }}>
            Futevôlei • {a.nivel} • {a.plano}
          </div>
        </div>
      </div>

      {/* Abas */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
        {abas.map((tab, i) => (
          <button key={tab} onClick={() => setAba(i)} style={{
            flex: 1, padding: '12px 8px', border: 'none', background: 'var(--white)',
            fontSize: 13, fontWeight: 600, cursor: 'pointer', textAlign: 'center',
            color: aba === i ? 'var(--sand-dark)' : 'var(--muted)',
            borderBottom: `2px solid ${aba === i ? 'var(--sand)' : 'transparent'}`,
            transition: 'all 0.15s',
          }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Aba Dados */}
      {aba === 0 && (
        <div style={{ padding: 16 }}>
          {[
            ['Telefone', `📱 ${a.telefone}`],
            ['Plano', `${a.plano} — R$${a.valor}/mês`],
            ['Vencimento', a.vencimento],
            ['Status', a.status],
            ['Entrada', a.entrada],
            ['Observações', a.observacoes],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>{k}</span>
              <span style={{ fontSize: 14, fontWeight: 500, color: k === 'Status' ? (a.status === 'Pago' ? 'var(--success)' : 'var(--danger)') : 'var(--navy)', maxWidth: 200, textAlign: 'right' }}>
                {k === 'Status' ? (a.status === 'Pago' ? '✓ Pago' : '⚠ Pendente') : v}
              </span>
            </div>
          ))}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
            <button onClick={() => handleWhatsApp(a.status === 'Pendente' ? 'cobrar' : 'lembrete')} style={{
              background: '#25D366', border: 'none', borderRadius: 'var(--r)', padding: 15,
              fontFamily: 'var(--font-head)', fontSize: 15, fontWeight: 700, color: 'var(--white)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'all 0.15s',
            }}>
              💬 {a.status === 'Pendente' ? 'Cobrar via WhatsApp' : 'Lembrete de treino'}
            </button>
            <BtnSecundario onClick={() => mostrarToast('✏️ Editar dados — em breve!')}>
              ✏️ Editar dados
            </BtnSecundario>
            <BtnSecundario onClick={() => handleWhatsApp('reativacao')} style={{ borderColor: '#6B7280', color: '#6B7280' }}>
              🔄 Mensagem de reativação
            </BtnSecundario>
          </div>
        </div>
      )}

      {/* Aba Presença */}
      {aba === 1 && (
        <div style={{ padding: 16 }}>
          <div style={{ fontFamily: 'var(--font-head)', fontSize: 13, fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>
            Abril 2025 — {a.presencas} presenças / {a.totalAulas} aulas
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {a.historico.map((d, i) => {
              const c = corDot[d] || corDot.n
              return (
                <div key={i} style={{
                  width: 28, height: 28, borderRadius: 6,
                  background: c.bg, color: c.txt,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 9, fontWeight: 700,
                }}>
                  {i < 27 ? i + 1 : ''}
                </div>
              )
            })}
          </div>
          <div style={{ marginTop: 12, display: 'flex', gap: 12, fontSize: 12, color: 'var(--muted)' }}>
            {[['#D1FAE5', 'Presente'], ['#FEE2E2', 'Faltou'], ['#FEF3C7', 'Atrasou']].map(([bg, label]) => (
              <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ display: 'inline-block', width: 12, height: 12, borderRadius: 3, background: bg }} />
                {label}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Aba Evolução */}
      {aba === 2 && (
        <div style={{ padding: 16 }}>
          {[
            ['Pontos fortes', a.fortes],
            ['A melhorar', a.melhorar],
            ['Evolução', a.evolucao],
            ['Nota', '⭐'.repeat(a.nota) + '☆'.repeat(5 - a.nota)],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>{k}</span>
              <span style={{ fontSize: 14, fontWeight: 500, color: k === 'Evolução' ? 'var(--success)' : 'var(--navy)', maxWidth: 190, textAlign: 'right' }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: 16 }}>
            <textarea
              value={nota}
              onChange={e => setNota(e.target.value)}
              placeholder="Adicionar observação técnica..."
              rows={3}
              style={{
                width: '100%', background: 'var(--off)', border: '1px solid var(--border)',
                borderRadius: 10, padding: 12, fontSize: 14, color: 'var(--txt)',
                resize: 'none', outline: 'none',
              }}
            />
            <BtnPrimario onClick={() => mostrarToast('💾 Observação salva!')} style={{ marginTop: 8 }}>
              💾 Salvar observação
            </BtnPrimario>
          </div>
        </div>
      )}
    </div>
  )
}
