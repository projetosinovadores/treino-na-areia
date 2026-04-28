import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { UserPlus, Mail, Lock, CheckCircle } from 'lucide-react'

export default function Cadastro() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (password !== confirmPassword) {
      return setError('As senhas não coincidem.')
    }
    
    if (password.length < 6) {
      return setError('A senha deve ter pelo menos 6 caracteres.')
    }

    setLoading(true)
    
    try {
      await register(email, password)
      setSuccess(true)
    } catch (err) {
      setError(err.message || 'Erro ao criar conta. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', 
        justifyContent: 'center', minHeight: '100vh', padding: 20,
        background: 'linear-gradient(135deg, #1A1C23 0%, #2D313A 100%)',
        color: 'var(--white)', textAlign: 'center'
      }}>
        <div style={{
          width: '100%', maxWidth: 400, padding: '40px 30px',
          background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)',
          borderRadius: 20, border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
        }}>
          <CheckCircle size={64} color="var(--green)" style={{ margin: '0 auto 20px' }} />
          <h2 style={{ marginBottom: 15 }}>Cadastro Realizado!</h2>
          <p style={{ color: '#ccc', marginBottom: 30, lineHeight: 1.5 }}>
            Enviamos um link de confirmação para <strong>{email}</strong>. 
            Acesse seu e-mail e clique no link para ativar sua conta e acessar a plataforma.
          </p>
          <Link to="/login" style={{
            display: 'inline-block', background: 'var(--sand)', color: 'var(--dark)',
            padding: '12px 24px', borderRadius: 8, textDecoration: 'none', fontWeight: 600
          }}>
            Ir para Login
          </Link>
        </div>
      </div>
    )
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
            <UserPlus size={32} />
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Criar Conta</h1>
          <p style={{ color: '#aaa', margin: '5px 0 0', fontSize: 14 }}>Comece a gerenciar seus alunos</p>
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
                placeholder="Mínimo 6 caracteres"
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 13, marginBottom: 5, color: '#ccc' }}>Confirmar Senha</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: 12, top: 11, color: '#aaa' }} />
              <input 
                type="password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={{
                  width: '100%', padding: '10px 10px 10px 40px',
                  background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 8, color: '#fff', fontSize: 14, outline: 'none'
                }}
                placeholder="Repita a senha"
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
            {loading ? 'Cadastrando...' : 'Criar Conta'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 25, fontSize: 14, color: '#aaa' }}>
          Já tem uma conta?{' '}
          <Link to="/login" style={{ color: 'var(--sand)', textDecoration: 'none', fontWeight: 600 }}>
            Fazer Login
          </Link>
        </div>
      </div>
    </div>
  )
}
