import React from 'react'
import { useApp } from '../contexts/AppContext'
import { Avatar, SectionTitle } from '../components/UI'
import { mesesAbrev, hoje } from '../data/mockData'

export default function Financeiro() {
  const { alunos, mostrarToast, abrirWhatsApp } = useApp()

  const pagos = alunos.filter(a => a.status === 'Pago')
  const pendentes = alunos.filter(a => a.status === 'Pendente')
  const totalRecebido = pagos.reduce((s, a) => s + a.valor, 0)
  const totalPendente = pendentes.reduce((s, a) => s + a.valor, 0)

  const cobrar = (aluno) => {
    const msg = 'Fala, tudo bem? Seu pagamento do treino está pendente 👍 me chama pra regularizar.'
    abrirWhatsApp(aluno.telefone, msg)
    mostrarToast(`💬 Cobrando ${aluno.nome.split(' ')[0]}...`)
  }

  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 16 }}>
      {/* Summary */}
      <div style={{ background: 'var(--navy)', padding: 20 }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>
          {mesesAbrev[hoje.getMonth()]} {hoje.getFullYear()}
        </div>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: 32, fontWeight: 800, color: 'var(--white)' }}>
          <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }}>R$ </span>
          {totalRecebido.toLocaleString('pt-BR')}
          <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>,00</span>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
          {[
            { label: 'Recebido', val: `R$${totalRecebido}`, cor: '#6EE7B7' },
            { label: 'Pendente', val: `R$${totalPendente}`, cor: '#FCA5A5' },
            { label: 'Vencendo', val: pendentes.length, cor: '#FCD34D' },
          ].map(({ label, val, cor }) => (
            <div key={label} style={{ flex: 1, background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: 12 }}>
              <div style={{ fontFamily: 'var(--font-head)', fontSize: 18, fontWeight: 800, color: cor }}>{val}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pendentes */}
      {pendentes.length > 0 && (
        <>
          <SectionTitle>⚠️ Pendências ({pendentes.length})</SectionTitle>
          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {pendentes.map(aluno => (
              <div key={aluno.id} style={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar iniciais={aluno.iniciais} cor={aluno.cor} size={40} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-head)', fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>{aluno.nome}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Vence {aluno.vencimento} • {aluno.plano}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                  <div style={{ fontFamily: 'var(--font-head)', fontSize: 15, fontWeight: 700, color: 'var(--navy)' }}>R${aluno.valor}</div>
                  <button onClick={() => cobrar(aluno)} style={{
                    background: '#25D366', border: 'none', borderRadius: 8,
                    padding: '5px 10px', fontSize: 11, fontWeight: 700, color: 'var(--white)',
                    cursor: 'pointer', transition: 'all 0.15s',
                  }}>
                    💬 Cobrar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Recebidos */}
      <SectionTitle style={{ marginTop: 8 }}>✅ Pagamentos recebidos</SectionTitle>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {pagos.map(aluno => (
          <div key={aluno.id} style={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar iniciais={aluno.iniciais} cor={aluno.cor} size={40} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-head)', fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>{aluno.nome}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>Pago em {aluno.vencimento}</div>
            </div>
            <div style={{ fontFamily: 'var(--font-head)', fontSize: 15, fontWeight: 700, color: 'var(--success)' }}>✓ R${aluno.valor}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
