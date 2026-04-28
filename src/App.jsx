import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './contexts/AppContext'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import TopBar from './components/TopBar'
import BottomNav from './components/BottomNav'
import Toast from './components/Toast'
import Dashboard from './pages/Dashboard'
import Alunos from './pages/Alunos'
import Perfil from './pages/Perfil'
import Presenca from './pages/Presenca'
import Treino from './pages/Treino'
import Financeiro from './pages/Financeiro'
import Planos from './pages/Planos'
import Login from './pages/auth/Login'
import Cadastro from './pages/auth/Cadastro'

// Componente para proteger rotas internas
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth()
  
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: 'var(--bg-main)' }}>
        <div style={{ color: 'var(--sand)', fontWeight: 'bold' }}>Carregando...</div>
      </div>
    )
  }
  
  return user ? children : <Navigate to="/login" />
}

// Layout principal do aplicativo quando logado
function AppLayout() {
  const { tela } = useApp()

  const telas = {
    dashboard: <Dashboard />,
    alunos: <Alunos />,
    perfil: <Perfil />,
    presenca: <Presenca />,
    treino: <Treino />,
    financeiro: <Financeiro />,
    planos: <Planos />,
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: '#E8EAED',
      padding: '0',
    }}>
      <div style={{
        width: '100%',
        maxWidth: 430,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--white)',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: '0 0 40px rgba(0,0,0,0.15)',
      }}>
        <TopBar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {telas[tela] || <Dashboard />}
        </div>
        <BottomNav />
        <Toast />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Cadastro />} />
            
            <Route path="/app/*" element={
              <PrivateRoute>
                <AppLayout />
              </PrivateRoute>
            } />
            
            {/* Redireciona a raiz para o app (que vai checar auth) */}
            <Route path="/" element={<Navigate to="/app" />} />
          </Routes>
        </Router>
      </AppProvider>
    </AuthProvider>
  )
}
