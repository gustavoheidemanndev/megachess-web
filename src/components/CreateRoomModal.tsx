import { useState } from 'react'
import { X } from 'lucide-react'

interface CreateRoomModalProps {
  onClose: () => void
  onCreate: (roomName: string) => void
}

export const CreateRoomModal = ({ onClose, onCreate }: CreateRoomModalProps) => {
  const [roomName, setRoomName] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (roomName.trim()) {
      setLoading(true)
      // Simulate API call
      setTimeout(() => {
        onCreate(roomName.trim())
        setLoading(false)
      }, 500)
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'white',
        borderRadius: '15px',
        padding: '30px',
        width: '100%',
        maxWidth: '500px',
        position: 'relative'
      }}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#666'
          }}
        >
          <X size={24} />
        </button>
        
        <h2 style={{ marginBottom: '20px', color: '#333' }}>Criar Nova Sala</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Nome da Sala</label>
            <input
              type="text"
              className="input-field"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder="Ex: Torneio dos Mestres"
              required
              autoFocus
            />
          </div>
          
          <div style={{ 
            background: '#f8f9fa', 
            padding: '15px', 
            borderRadius: '10px',
            marginBottom: '20px'
          }}>
            <h4 style={{ marginBottom: '10px', color: '#333' }}>Configurações da Sala</h4>
            <ul style={{ color: '#666', paddingLeft: '20px' }}>
              <li>Máximo de 2 jogadores</li>
              <li>Tempo padrão: 30 minutos</li>
              <li>Modo: Xadrez Clássico</li>
              <li>Classificação: Alterada após partida</li>
            </ul>
          </div>
          
          <div style={{ display: 'flex', gap: '15px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              style={{ flex: 1 }}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !roomName.trim()}
              style={{ flex: 1 }}
            >
              {loading ? 'Criando...' : 'Criar Sala'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}