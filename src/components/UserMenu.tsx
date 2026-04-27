import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Settings, User, LogOut, Edit } from 'lucide-react'

interface UserMenuProps {
  user: {
    username: string
    avatar: string
    score: number
  }
}

export const UserMenu = ({ user }: UserMenuProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const { logout, updateProfile } = useAuth()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleEditProfile = () => {
    const newUsername = prompt('Novo nome de usuário:', user.username)
    if (newUsername && newUsername.trim()) {
      updateProfile({ username: newUsername.trim() })
    }
    setIsOpen(false)
  }

  const handleSettings = () => {
    alert('Configurações - Em desenvolvimento')
    setIsOpen(false)
  }

  const handleLogout = () => {
    logout()
    setIsOpen(false)
  }

  return (
    <div style={{ position: 'relative' }} ref={menuRef}>
      <img
        src={user.avatar}
        alt={user.username}
        className="user-avatar"
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: 'pointer' }}
      />
      
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '60px',
          right: '0',
          background: 'white',
          borderRadius: '10px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
          minWidth: '200px',
          zIndex: 1000,
          overflow: 'hidden'
        }}>
          <div style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
            <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>{user.username}</div>
            <div style={{ color: '#666', fontSize: '0.9rem', marginTop: '5px' }}>
              Pontuação: {user.score}
            </div>
          </div>
          
          <div style={{ padding: '5px 0' }}>
            <button
              onClick={handleEditProfile}
              style={{
                width: '100%',
                padding: '12px 15px',
                background: 'none',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: '#333',
                fontSize: '0.95rem'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
            >
              <Edit size={18} />
              Editar Perfil
            </button>
            
            <button
              onClick={handleSettings}
              style={{
                width: '100%',
                padding: '12px 15px',
                background: 'none',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: '#333',
                fontSize: '0.95rem'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
            >
              <Settings size={18} />
              Configurações
            </button>
            
            <button
              onClick={handleLogout}
              style={{
                width: '100%',
                padding: '12px 15px',
                background: 'none',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: '#ff4757',
                fontSize: '0.95rem',
                borderTop: '1px solid #eee'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#fff5f5'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
            >
              <LogOut size={18} />
              Sair
            </button>
          </div>
        </div>
      )}
    </div>
  )
}