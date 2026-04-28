import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { Avatar, NivelBadge } from '../components/UI'

const filtros = ['Todos', 'Iniciante', 'Intermediário', 'Avançado', 'Pendente 💰']

export default function Alunos() {
  const { alunos, loadingAlunos, buscarAlunos, navegarPara, setAlunoSelecionado, mostrarToast, checarLimitePlano } = useApp()
  const { professor } = useAuth()
  const [busca, setBusca] = useState('')
  const [filtro, setFiltro] = useState('Todos')
  
  // Estado do Modal de Cadastro
  const [showModal, setShowModal] = useState(false)
  const [novoAluno, setNovoAluno] = useState({ nome: '', telefone: '', nivel: 'Iniciante', plano: 'Mensal', valor: 150 })
  const [salvando, setSalvando] = useState(false)

  const alunosFiltrados = alunos.filter(a => {
    const matchBusca = a.nome.toLowerCase().includes(busca.toLowerCase())
    const matchFiltro =
      filtro === 'Todos' ? true :
      filtro === 'Pendente 💰' ? a.status === 'Pendente' :
      a.nivel === filtro
    return matchBusca && matchFiltro
  })

  const abrirPerfil = (aluno) => {
    setAlunoSelecionado(aluno)
    navegarPara('perfil')
  }

  const handleSalvarAluno = async (e) => {
    e.preventDefault()
    if (!professor) return
    setSalvando(true)
    
    // Gerar iniciais
    const partesNome = novoAluno.nome.split(' ')
    const iniciais = partesNome.length > 1 
      ? (partesNome[0][0] + partesNome[1][0]).toUpperCase()
      : novoAluno.nome.substring(0, 2).toUpperCase()
      
    const cores = ['blue', 'green', 'yellow', 'red', 'purple']
    const cor = cores[Math.floor(Math.random() * cores.length)]

    try {
      const { error } = await supabase.from('alunos').insert([{
        professor_id: professor.id,
        nome: novoAluno.nome,
        telefone: novoAluno.telefone,
        nivel: novoAluno.nivel,
        plano: novoAluno.plano,
        valor: novoAluno.valor,
        status: 'Pago', // Padrão
        presencas: 0,
        iniciais,
        cor
      }])

      if (error) throw error

      mostrarToast('✅ Aluno cadastrado com sucesso!')
      setShowModal(false)
      setNovoAluno({ nome: '', telefone: '', nivel: 'Iniciante', plano: 'Mensal', valor: 150 })
      buscarAlunos() // Atualiza a lista
    } catch (err) {
      console.error(err)
      mostrarToast('❌ Erro ao cadastrar aluno.')
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 16 }}>
      {/* Search */}
      <div style={{ padding: '12px 16px', display: 'flex', gap: 8 }}>
        <input
          value={busca}
          onChange={e => setBusca(e.target.value)}
          placeholder="🔍  Buscar aluno..."
          style={{
            flex: 1, background: 'var(--off)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '10px 14px', fontSize: 14, color: 'var(--txt)',
            outline: 'none',
          }}
          onFocus={e => e.target.style.borderColor = 'var(--sand)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
        <button onClick={() => {
          if (checarLimitePlano()) {
            setShowModal(true)
          }
        }} style={{
          background: 'var(--sand)', border: 'none', borderRadius: 10,
          padding: '10px 16px', fontFamily: 'var(--font-head)', fontWeight: 700,
          fontSize: 13, color: 'var(--navy)', cursor: 'pointer',
          whiteSpace: 'nowrap', transition: 'all 0.15s',
        }}>
          + Aluno
        </button>
      </div>

      {/* Filtros */}
      <div style={{ padding: '0 16px 12px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {filtros.map(f => (
          <button key={f} onClick={() => setFiltro(f)} style={{
            background: filtro === f ? 'var(--navy)' : 'var(--off)',
            border: `1px solid ${filtro === f ? 'var(--navy)' : 'var(--border)'}`,
            borderRadius: 20, padding: '5px 12px', fontSize: 12, fontWeight: 500,
            color: filtro === f ? 'var(--white)' : 'var(--muted)',
            cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.15s',
          }}>
            {f === 'Todos' ? `Todos (${alunos.length})` : f}
          </button>
        ))}
      </div>

      {/* Lista */}
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {alunosFiltrados.map(aluno => (
          <div key={aluno.id} onClick={() => abrirPerfil(aluno)} style={{
            background: 'var(--white)', border: '1px solid var(--border)',
            borderRadius: 'var(--r)', padding: 14,
            display: 'flex', alignItems: 'center', gap: 12,
            cursor: 'pointer', transition: 'all 0.15s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--sand)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(245,166,35,0.15)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none' }}
          >
            <Avatar iniciais={aluno.iniciais} cor={aluno.cor} size={44} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-head)', fontSize: 15, fontWeight: 700, color: 'var(--navy)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {aluno.nome}
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                {aluno.plano} • {aluno.presencas} presenças
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
              <NivelBadge nivel={aluno.nivel} />
              <span style={{ fontSize: 11, fontWeight: 600, color: aluno.status === 'Pago' ? 'var(--success)' : 'var(--danger)' }}>
                {aluno.status === 'Pago' ? '✓ Pago' : '⚠ Pendente'}
              </span>
            </div>
          </div>
        ))}
        {alunosFiltrados.length === 0 && !loadingAlunos && (
          <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--muted)' }}>
            Nenhum aluno encontrado
          </div>
        )}
        {loadingAlunos && (
          <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--muted)' }}>
            Carregando alunos...
          </div>
        )}
      </div>

      {/* Modal de Cadastro */}
      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex',
          alignItems: 'center', justifyContent: 'center', padding: 20
        }}>
          <div style={{
            background: 'var(--white)', width: '100%', maxWidth: 400,
            borderRadius: 20, padding: 24, boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
          }}>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 20, color: 'var(--navy)', margin: '0 0 20px' }}>Novo Aluno</h2>
            <form onSubmit={handleSalvarAluno} style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
              <div>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 5 }}>Nome Completo</label>
                <input required value={novoAluno.nome} onChange={e => setNovoAluno({...novoAluno, nome: e.target.value})}
                  style={{ width: '100%', padding: 12, border: '1px solid var(--border)', borderRadius: 10, outline: 'none' }} />
              </div>
              <div>
                <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 5 }}>WhatsApp</label>
                <input required value={novoAluno.telefone} onChange={e => setNovoAluno({...novoAluno, telefone: e.target.value})}
                  placeholder="(00) 00000-0000"
                  style={{ width: '100%', padding: 12, border: '1px solid var(--border)', borderRadius: 10, outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', gap: 15 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 5 }}>Nível</label>
                  <select value={novoAluno.nivel} onChange={e => setNovoAluno({...novoAluno, nivel: e.target.value})}
                    style={{ width: '100%', padding: 12, border: '1px solid var(--border)', borderRadius: 10, outline: 'none', background: 'var(--white)' }}>
                    <option>Iniciante</option>
                    <option>Intermediário</option>
                    <option>Avançado</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 13, color: 'var(--muted)', display: 'block', marginBottom: 5 }}>Mensalidade (R$)</label>
                  <input type="number" required value={novoAluno.valor} onChange={e => setNovoAluno({...novoAluno, valor: e.target.value})}
                    style={{ width: '100%', padding: 12, border: '1px solid var(--border)', borderRadius: 10, outline: 'none' }} />
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                <button type="button" onClick={() => setShowModal(false)} style={{
                  flex: 1, padding: 12, background: 'var(--off)', border: 'none', borderRadius: 10,
                  color: 'var(--muted)', fontWeight: 600, cursor: 'pointer'
                }}>Cancelar</button>
                <button type="submit" disabled={salvando} style={{
                  flex: 1, padding: 12, background: 'var(--sand)', border: 'none', borderRadius: 10,
                  color: 'var(--navy)', fontWeight: 700, cursor: salvando ? 'not-allowed' : 'pointer',
                  opacity: salvando ? 0.7 : 1
                }}>{salvando ? 'Salvando...' : 'Cadastrar'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
