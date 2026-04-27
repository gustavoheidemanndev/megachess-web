import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { ChessBoard3D } from '../components/ChessBoard3D'
import { Chat } from '../components/Chat'
import { UserMenu } from '../components/UserMenu'
import { ArrowLeft, Trophy } from 'lucide-react'

const GamePage = () => {
  const { roomId } = useParams<{ roomId: string }>()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([
    { id: '1', text: 'Bem-vindo à partida!', sender: 'system', time: '10:30' },
    { id: '2', text: 'Olá! Pronto para jogar?', sender: 'joao123', time: '10:31' },
    { id: '3', text: 'Sim! Vamos começar!', sender: user?.username || 'você', time: '10:32' },
  ])
  const [opponent, setOpponent] = useState({
    username: 'joao123',
    score: 850,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=joao123'
  })
  const [gameStarted, setGameStarted] = useState(true)

  useEffect(() => {
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])

  const handleSendMessage = (text: string) => {
    const newMessage = {
      id: Date.now().toString(),
      text,
      sender: user?.username || 'você',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setMessages([...messages, newMessage])
  }

  const handleMove = (from: string, to: string) => {
    console.log(`Move from ${from} to ${to}`)
    // In a real app, this would send the move to the server
  }

  const handleResign = () => {
    if (confirm('Tem certeza que deseja desistir?')) {
      navigate('/dashboard')
    }
  }

  if (!user) return null

  return (
    <div className="game-container">
      <div className="board-section">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          width: '100%',
          maxWidth: '600px',
          marginBottom: '20px'
        }}>
          <button 
            className="btn btn-secondary"
            onClick={() => navigate('/dashboard')}
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <ArrowLeft size={20} />
            Voltar
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ textAlign: 'center' }}>
              <img 
                src={user.avatar} 
                alt={user.username}
                className="user-avatar"
                style={{ width: '60px', height: '60px' }}
              />
              <div style={{ marginTop: '5px', fontWeight: '600', color: '#fff' }}>{user.username}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '2px' }}>
                <Trophy size={14} color="#FFD700" />
                {user.score}
              </div>
            </div>
            
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#fff', textShadow: '0 0 20px rgba(167, 139, 250, 0.8)' }}>VS</div>
            
            <div style={{ textAlign: 'center' }}>
              <img 
                src={opponent.avatar} 
                alt={opponent.username}
                className="user-avatar"
                style={{ width: '60px', height: '60px' }}
              />
              <div style={{ marginTop: '5px', fontWeight: '600', color: '#fff' }}>{opponent.username}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '2px' }}>
                <Trophy size={14} color="#FFD700" />
                {opponent.score}
              </div>
            </div>
          </div>
          
          <UserMenu user={user} />
        </div>
        
        <ChessBoard3D onMove={handleMove} />
        
        <div style={{ 
          display: 'flex', 
          gap: '15px', 
          marginTop: '30px',
          width: '100%',
          maxWidth: '600px',
          justifyContent: 'center'
        }}>
          <button className="btn btn-primary" onClick={() => setGameStarted(!gameStarted)}>
            {gameStarted ? 'Pausar Jogo' : 'Continuar Jogo'}
          </button>
          <button className="btn btn-secondary" onClick={handleResign}>
            Desistir
          </button>
          <button className="btn btn-secondary" onClick={() => alert('Empate oferecido!')}>
            Oferecer Empate
          </button>
        </div>
      </div>
      
      <div className="chat-section">
        <h3 style={{ marginBottom: '20px', color: '#fff' }}>Chat da Partida</h3>
        
        <Chat 
          messages={messages}
          onSendMessage={handleSendMessage}
          currentUser={user.username}
        />
        
        <div style={{ marginTop: '20px', padding: '15px', background: 'rgba(30, 30, 30, 0.8)', borderRadius: '10px', border: '1px solid rgba(138, 43, 226, 0.3)' }}>
          <h4 style={{ marginBottom: '10px', color: '#a78bfa' }}>Informações da Sala</h4>
          <p style={{ color: '#fff' }}><strong>Sala:</strong> {roomId}</p>
          <p style={{ color: '#fff' }}><strong>Status:</strong> {gameStarted ? 'Em andamento' : 'Pausada'}</p>
          <p style={{ color: '#fff' }}><strong>Turno:</strong> {gameStarted ? 'Brancas' : 'Negras'}</p>
          <p style={{ color: '#fff' }}><strong>Tempo:</strong> 10:00 / 30:00</p>
        </div>
      </div>
    </div>
  )
}

export default GamePage