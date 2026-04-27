import { Users, Clock, User } from 'lucide-react'

interface Room {
  id: string
  name: string
  host: string
  players: number
  maxPlayers: number
  createdAt: string
}

interface RoomListProps {
  rooms: Room[]
  onJoinRoom: (roomId: string) => void
}

export const RoomList = ({ rooms, onJoinRoom }: RoomListProps) => {
  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    
    if (diffMins < 1) return 'Agora mesmo'
    if (diffMins < 60) return `${diffMins} min atrás`
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} h atrás`
    return `${Math.floor(diffMins / 1440)} dias atrás`
  }

  return (
    <div>
      {rooms.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#666',
          background: '#f8f9fa',
          borderRadius: '10px'
        }}>
          <Users size={48} style={{ marginBottom: '20px', opacity: 0.5 }} />
          <h3>Nenhuma sala disponível</h3>
          <p>Crie uma nova sala para começar a jogar!</p>
        </div>
      ) : (
        rooms.map(room => (
          <div key={room.id} className="room-card">
            <div style={{ flex: 1 }}>
              <h3 style={{ marginBottom: '5px', color: '#333' }}>{room.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#666' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <User size={16} />
                  <span>{room.host}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Users size={16} />
                  <span>{room.players}/{room.maxPlayers}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Clock size={16} />
                  <span>{getTimeAgo(room.createdAt)}</span>
                </div>
              </div>
            </div>
            
            <button
              className="btn btn-primary"
              onClick={() => onJoinRoom(room.id)}
              disabled={room.players >= room.maxPlayers}
              style={{ 
                opacity: room.players >= room.maxPlayers ? 0.5 : 1,
                cursor: room.players >= room.maxPlayers ? 'not-allowed' : 'pointer'
              }}
            >
              {room.players >= room.maxPlayers ? 'Sala Cheia' : 'Entrar'}
            </button>
          </div>
        ))
      )}
    </div>
  )
}