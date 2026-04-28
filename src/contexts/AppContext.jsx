import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { supabase } from '../lib/supabase'

const AppContext = createContext()

export function AppProvider({ children }) {
  const { user, professor } = useAuth()
  const [tela, setTela] = useState('dashboard')
  const [alunoSelecionado, setAlunoSelecionado] = useState(null)
  const [alunos, setAlunos] = useState([])
  const [loadingAlunos, setLoadingAlunos] = useState(false)
  const [toast, setToast] = useState({ msg: '', show: false })

  useEffect(() => {
    if (user && professor) {
      buscarAlunos()
    } else {
      setAlunos([]) // Zera os alunos ao deslogar
    }
  }, [user, professor])

  const buscarAlunos = async () => {
    if (!supabase || !user) return
    setLoadingAlunos(true)
    try {
      const { data, error } = await supabase
        .from('alunos')
        .select('*')
        .order('nome')
      if (!error && data) {
        setAlunos(data)
      }
    } catch (err) {
      console.error("Erro ao buscar alunos:", err)
    } finally {
      setLoadingAlunos(false)
    }
  }

  const checarLimitePlano = () => {
    if (professor?.plano === 'basico' && alunos.length >= 20) {
      mostrarToast('⚠ Limite do Plano Básico (20 alunos) atingido. Faça upgrade!')
      return false
    }
    return true
  }

  const navegarPara = (novaTela, aluno = null) => {
    setTela(novaTela)
    if (aluno) setAlunoSelecionado(aluno)
  }

  const mostrarToast = (msg) => {
    setToast({ msg, show: true })
    setTimeout(() => setToast({ msg: '', show: false }), 2500)
  }

  const abrirWhatsApp = (telefone, mensagem) => {
    if(!telefone) return
    const num = telefone.replace(/\D/g, '')
    const url = `https://wa.me/55${num}?text=${encodeURIComponent(mensagem)}`
    window.open(url, '_blank')
  }

  return (
    <AppContext.Provider value={{
      tela, navegarPara,
      alunoSelecionado, setAlunoSelecionado,
      alunos, setAlunos, loadingAlunos, buscarAlunos,
      checarLimitePlano,
      toast, mostrarToast,
      abrirWhatsApp,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
