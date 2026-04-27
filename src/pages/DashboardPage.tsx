import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { UserMenu } from '../components/UserMenu'
import { RoomList } from '../components/RoomList'
import { CreateRoomModal } from '../components/CreateRoomModal'
import { Trophy, Plus, LogOut } from 'lucide-react'

const DashboardPage = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [rooms, setRooms] = useState<any[]>([
    { id: '1', name: 'Sala do João', host: 'joao123', players: 1, maxPlayers: 2, createdAt: '2024-01-15T10:30:00Z' },
    { id: '2', name: 'Torneio Masters', host: 'ana_chess', players: 1, maxPlayers: 2, createdAt: '2024-01-15T11:00:00Z' },
    { id: '3', name: 'Partida Rápida', host: 'pedro_xadrez', players: 2, maxPlayers: 2, createdAt: '2024-01-15T11:15:00Z' },
    { id: '4', name: 'Amigos do Xadrez', host: 'maria_rainha', players: 1, maxPlayers: 2, createdAt: '2024-01-15T11:30:00Z' },
  ])

  useEffect(() => {
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])

  const handleJoinRoom = (roomId: string) => {
    navigate(`/game/${roomId}`)
  }

  const handleCreateRoom = (roomName: string) => {
    const newRoom = {
      id: Date.now().toString(),
      name: roomName,
      host: user?.username,
      players: 1,
      maxPlayers: 2,
      createdAt: new Date().toISOString()
    }
    setRooms([newRoom, ...rooms])
    setShowCreateModal(false)
    navigate(`/game/${newRoom.id}`)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  if (!user) return null

  return (
    <div className="dashboard-container">
      <div className="header">
        <div className="user-score">
          <Trophy style={{ marginRight: '10px', display: 'inline-block', color: '#FFD700' }} />
          Pontuação: {user.score}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button 
            className="btn btn-secondary"
            onClick={() => setShowCreateModal(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Plus size={20} />
            Criar Sala
          </button>
          
          <button 
            className="btn btn-secondary"
            onClick={handleLogout}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <LogOut size={20} />
            Sair
          </button>
          
          <UserMenu user={user} />
        </div>
      </div>

      <div className="rooms-container">
        <h2 style={{ marginBottom: '30px', color: '#333', fontSize: '2rem' }}>
          Salas Disponíveis
        </h2>
        
        <RoomList rooms={rooms} onJoinRoom={handleJoinRoom} />
      </div>

      {showCreateModal && (
        <CreateRoomModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateRoom}
        />
      )}
    </div>
  )
}

export default DashboardPage