import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { LogIn, Mail, Lock } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    try {
      await login(email, password)
      navigate('/app')
    } catch (err) {
      if (err.message === 'Email not confirmed') {
        setError('Por favor, confirme seu e-mail antes de fazer login. Verifique sua caixa de entrada.')
      } else if (err.message === 'Invalid login credentials') {
        setError('E-mail ou senha incorretos.')
      } else {
        setError('Erro ao fazer login. Tente novamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', 
      justifyContent: 'center', minHeight: '100vh', padding: 20,
      background: 'linear-gradient(135deg, #1A1C23 0%, #2D313A 100%)',
      color: 'var(--white)',
    }}>
      <div style={{
        width: '100%', maxWidth: 400, padding: 30,
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        borderRadius: 20, border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <div style={{ 
            width: 60, height: 60, background: 'var(--sand)', 
            borderRadius: 15, display: 'flex', alignItems: 'center', 
            justifyContent: 'center', margin: '0 auto 15px',
            color: 'var(--dark)'
          }}>
            <LogIn size={32} />
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Treino na Areia</h1>
          <p style={{ color: '#aaa', margin: '5px 0 0', fontSize: 14 }}>Área do Professor</p>
        </div>

        {error && (
          <div style={{ 
            background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #EF4444', 
            color: '#EF4444', padding: 12, borderRadius: 8, marginBottom: 20, 
            fontSize: 14, textAlign: 'center' 
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, marginBottom: 5, color: '#ccc' }}>E-mail</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: 12, top: 11, color: '#aaa' }} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%', padding: '10px 10px 10px 40px',
                  background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 8, color: '#fff', fontSize: 14, outline: 'none'
                }}
                placeholder="seu@email.com"
              />
            </div>
          </div>
          
          <div>
            <label style={{ display: 'block', fontSize: 13, marginBottom: 5, color: '#ccc' }}>Senha</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: 12, top: 11, color: '#aaa' }} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%', padding: '10px 10px 10px 40px',
                  background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 8, color: '#fff', fontSize: 14, outline: 'none'
                }}
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{
              background: 'var(--sand)', color: 'var(--dark)',
              padding: 12, borderRadius: 8, border: 'none',
              fontWeight: 600, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: 10, transition: '0.2s', opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 25, fontSize: 14, color: '#aaa' }}>
          Não tem uma conta?{' '}
          <Link to="/cadastro" style={{ color: 'var(--sand)', textDecoration: 'none', fontWeight: 600 }}>
            Cadastre-se
          </Link>
        </div>
      </div>
    </div>
  )
}
