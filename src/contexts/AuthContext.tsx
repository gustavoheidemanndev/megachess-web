import { createContext, useContext, useState, ReactNode } from 'react'

interface User {
  id: string
  username: string
  email: string
  avatar: string
  score: number
}

interface AuthContextType {
  user: User | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    // Mock user for demo
    const stored = localStorage.getItem('chess_user')
    return stored ? JSON.parse(stored) : null
  })

  const login = async (username: string, password: string): Promise<boolean> => {
    // Mock login - in real app, this would call an API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockUser: User = {
      id: '1',
      username,
      email: `${username}@example.com`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      score: Math.floor(Math.random() * 1000) + 500
    }
    
    setUser(mockUser)
    localStorage.setItem('chess_user', JSON.stringify(mockUser))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('chess_user')
  }

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data }
      setUser(updatedUser)
      localStorage.setItem('chess_user', JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}