import { useState } from 'react'
import { Send } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: string
  time: string
}

interface ChatProps {
  messages: Message[]
  onSendMessage: (text: string) => void
  currentUser: string
}

export const Chat = ({ messages, onSendMessage, currentUser }: ChatProps) => {
  const [newMessage, setNewMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim())
      setNewMessage('')
    }
  }

  return (
    <>
      <div className="chat-messages">
        {messages.map(message => (
          <div
            key={message.id}
            className={`chat-message ${message.sender === currentUser ? 'own' : ''}`}
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              marginBottom: '5px'
            }}>
              <strong>{message.sender === currentUser ? 'Você' : message.sender}</strong>
              <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>{message.time}</span>
            </div>
            <div>{message.text}</div>
          </div>
        ))}
      </div>
      
      <form onSubmit={handleSubmit} className="chat-input-container">
        <input
          type="text"
          className="chat-input"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Digite sua mensagem..."
        />
        <button
          type="submit"
          className="btn btn-primary"
          style={{ 
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Send size={18} />
          Enviar
        </button>
      </form>
    </>
  )
}