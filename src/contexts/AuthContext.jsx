import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [professor, setProfessor] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) {
      console.warn("Supabase não configurado. Verifique as variáveis de ambiente.")
      setLoading(false)
      return
    }

    // Pega a sessão atual
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchProfessor(session.user.id)
      } else {
        setLoading(false)
      }
    })

    // Escuta mudanças na autenticação (login, logout, token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchProfessor(session.user.id)
      } else {
        setProfessor(null)
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const fetchProfessor = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('professores')
        .select('*')
        .eq('id', userId)
        .single()
      
      if (!error && data) {
        setProfessor(data)
      }
    } catch (err) {
      console.error("Erro ao buscar professor:", err)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    if (!supabase) throw new Error("Supabase não configurado")
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) throw error
    return data
  }

  const register = async (email, password) => {
    if (!supabase) throw new Error("Supabase não configurado")
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin
      }
    })
    if (error) throw error
    return data
  }

  const logout = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
  }

  return (
    <AuthContext.Provider value={{ user, professor, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  return useContext(AuthContext)
}
