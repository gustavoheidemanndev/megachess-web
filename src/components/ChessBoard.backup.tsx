import { useState } from 'react'

interface ChessBoardProps {
  onMove: (from: string, to: string) => void
}

const initialBoard = [
  ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'],
  ['♟', '♟', '♟', '♟', '♟', '♟', '♟', '♟'],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['', '', '', '', '', '', '', ''],
  ['♙', '♙', '♙', '♙', '♙', '♙', '♙', '♙'],
  ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖']
]

const Piece3D = ({ piece, isBlack }: { piece: string; isBlack: boolean }) => {
  const color = isBlack ? '#1a1a1a' : '#f5f5f5'
  const isPawn = piece === '♟' || piece === '♙'
  const isRook = piece === '♜' || piece === '♖'
  const isKnight = piece === '♞' || piece === '♘'
  const isBishop = piece === '♝' || piece === '♗'
  const isQueen = piece === '♛' || piece === '♕'
  const isKing = piece === '♚' || piece === '♔'
  
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d' }}>
      <div style={{ position: 'absolute', bottom: '5px', left: '50%', transform: 'translateX(-50%)', width: '25px', height: '6px', background: color, borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.5)' }} />
      <div style={{ position: 'absolute', bottom: '11px', left: '50%', transform: 'translateX(-50%)', width: isPawn ? '12px' : isRook ? '18px' : '14px', height: isPawn ? '20px' : isRook ? '25px' : isKnight ? '22px' : isBishop ? '26px' : isQueen ? '28px' : '30px', background: `linear-gradient(to right, ${isBlack ? '#000' : '#fff'}, ${color})`, borderRadius: isPawn ? '6px 6px 0 0' : isRook ? '2px' : '4px', boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.3), 2px 0 4px rgba(0,0,0,0.2)' }} />
      {(isQueen || isKing) && (
        <div style={{ position: 'absolute', bottom: isQueen ? '39px' : '41px', left: '50%', transform: 'translateX(-50%)', width: '18px', height: '8px', background: color, borderRadius: '2px', boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.3)' }}>
          <div style={{ position: 'absolute', top: '-4px', left: '2px', width: '3px', height: '5px', background: color, borderRadius: '1px 1px 0 0' }} />
          <div style={{ position: 'absolute', top: isQueen ? '-5px' : '-4px', left: '50%', transform: 'translateX(-50%)', width: '3px', height: isQueen ? '6px' : '5px', background: color, borderRadius: '1px 1px 0 0' }} />
          <div style={{ position: 'absolute', top: '-4px', right: '2px', width: '3px', height: '5px', background: color, borderRadius: '1px 1px 0 0' }} />
        </div>
      )}
      {isKing && (
        <>
          <div style={{ position: 'absolute', bottom: '49px', left: '50%', transform: 'translateX(-50%)', width: '2px', height: '8px', background: color }} />
          <div style={{ position: 'absolute', bottom: '52px', left: '50%', transform: 'translateX(-50%)', width: '8px', height: '2px', background: color }} />
        </>
      )}
      {isBishop && (
        <>
          <div style={{ position: 'absolute', bottom: '37px', left: '50%', transform: 'translateX(-50%)', width: '12px', height: '12px', background: color, borderRadius: '50%', boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.3)' }} />
          <div style={{ position: 'absolute', bottom: '47px', left: '50%', transform: 'translateX(-50%)', width: '2px', height: '6px', background: color }} />
          <div style={{ position: 'absolute', bottom: '48px', left: '50%', transform: 'translateX(-50%)', width: '6px', height: '2px', background: color }} />
        </>
      )}
      {isKnight && (
        <div style={{ position: 'absolute', bottom: '30px', left: '52%', transform: 'translateX(-50%)', width: '16px', height: '12px', background: color, borderRadius: '8px 8px 4px 4px', boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.3)' }}>
          <div style={{ position: 'absolute', top: '-3px', right: '3px', width: '4px', height: '6px', background: color, borderRadius: '2px 2px 0 0' }} />
        </div>
      )}
      {isRook && (
        <div style={{ position: 'absolute', bottom: '36px', left: '50%', transform: 'translateX(-50%)', width: '20px', height: '8px', background: color, borderRadius: '2px 2px 0 0' }}>
          <div style={{ position: 'absolute', top: '-4px', left: '2px', width: '4px', height: '4px', background: color }} />
          <div style={{ position: 'absolute', top: '-4px', right: '2px', width: '4px', height: '4px', background: color }} />
        </div>
      )}
      {isPawn && (
        <div style={{ position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)', width: '14px', height: '14px', background: color, borderRadius: '50%', boxShadow: 'inset -2px -2px 4px rgba(0,0,0,0.3)' }} />
      )}
    </div>
  )
}

export const ChessBoard = ({ onMove }: ChessBoardProps) => {
  const [board, setBoard] = useState(initialBoard)
  const [selectedPiece, setSelectedPiece] = useState<{ row: number; col: number } | null>(null)
  const [validMoves, setValidMoves] = useState<string[]>([])
  const [rotation, setRotation] = useState({ x: 35, y: -25 })

  const handleSquareClick = (row: number, col: number) => {
    const piece = board[row][col]
    if (selectedPiece) {
      const newBoard = [...board.map(r => [...r])]
      newBoard[row][col] = newBoard[selectedPiece.row][selectedPiece.col]
      newBoard[selectedPiece.row][selectedPiece.col] = ''
      setBoard(newBoard)
      onMove('a1', 'a2')
      setSelectedPiece(null)
      setValidMoves([])
    } else if (piece) {
      setSelectedPiece({ row, col })
      const moves = []
      if (row > 0) moves.push(`${String.fromCharCode(97 + col)}${8 - row + 1}`)
      if (row < 7) moves.push(`${String.fromCharCode(97 + col)}${8 - row - 1}`)
      if (col > 0) moves.push(`${String.fromCharCode(97 + col - 1)}${8 - row}`)
      if (col < 7) moves.push(`${String.fromCharCode(97 + col + 1)}${8 - row}`)
      setValidMoves(moves)
    }
  }

  const isBlackPiece = (piece: string) => ['♜', '♞', '♝', '♛', '♚', '♟'].includes(piece)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px', position: 'relative', zIndex: 2 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 70px)', gap: '0px', marginBottom: '15px', marginLeft: '60px' }}>
        {['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((letter) => (
          <div key={letter} style={{ textAlign: 'center', fontWeight: '700', color: '#fff', fontSize: '1.2rem', textShadow: '0 0 10px rgba(167, 139, 250, 0.8)' }}>{letter}</div>
        ))}
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', marginRight: '15px', height: '560px' }}>
          {[8, 7, 6, 5, 4, 3, 2, 1].map(num => (
            <div key={num} style={{ height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: '#fff', fontSize: '1.2rem', textShadow: '0 0 10px rgba(167, 139, 250, 0.8)' }}>{num}</div>
          ))}
        </div>
        
        <div style={{ perspective: '2000px', perspectiveOrigin: '50% 50%' }}>
          <div style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`, transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)', transformStyle: 'preserve-3d', position: 'relative' }}>
            <div style={{ position: 'absolute', width: '600px', height: '600px', background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)', borderRadius: '10px', transform: 'translateZ(-100px) translateY(30px) rotateX(90deg)', filter: 'blur(30px)', left: '-20px', top: '-20px' }} />
            <div style={{ position: 'absolute', width: '560px', height: '560px', background: 'linear-gradient(135deg, #2c1810 0%, #1a0f08 100%)', borderRadius: '8px', transform: 'translateZ(-80px)', boxShadow: '0 50px 100px rgba(0,0,0,0.9)' }} />
            <div style={{ position: 'absolute', width: '580px', height: '580px', background: 'linear-gradient(135deg, #3d2817 0%, #2c1810 100%)', borderRadius: '10px', transform: 'translateZ(-40px)', top: '-10px', left: '-10px', boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5), 0 20px 60px rgba(0,0,0,0.8)' }} />
            <div style={{ position: 'absolute', width: '570px', height: '570px', background: 'linear-gradient(135deg, #4a3420 0%, #3d2817 100%)', borderRadius: '8px', transform: 'translateZ(-20px)', top: '-5px', left: '-5px', boxShadow: 'inset 0 0 30px rgba(0,0,0,0.4)', border: '2px solid rgba(139, 69, 19, 0.4)' }} />
            
            <div style={{ width: '560px', height: '560px', display: 'grid', gridTemplateColumns: 'repeat(8, 70px)', gridTemplateRows: 'repeat(8, 70px)', border: '3px solid #2c1810', borderRadius: '4px', transform: 'translateZ(0px)', position: 'relative', zIndex: 1, boxShadow: '0 0 0 1px #4a3420, 0 30px 80px rgba(0,0,0,0.6)', overflow: 'hidden' }}>
              {board.map((row, ri) => row.map((piece, ci) => {
                const isLight = (ri + ci) % 2 === 0
                const selected = selectedPiece?.row === ri && selectedPiece?.col === ci
                const validMove = validMoves.length > 0 && !piece
                
                return (
                  <div key={ri + '-' + ci} onClick={() => handleSquareClick(ri, ci)} style={{ position: 'relative', cursor: 'pointer', transformStyle: 'preserve-3d', background: isLight ? 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)' : 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)', boxShadow: isLight ? 'inset 0 0 20px rgba(0,0,0,0.05), inset 2px 2px 4px rgba(255,255,255,0.3)' : 'inset 0 0 20px rgba(0,0,0,0.3), inset 2px 2px 4px rgba(255,255,255,0.05)', border: selected ? '3px solid #a78bfa' : validMove ? '2px solid rgba(167, 139, 250, 0.5)' : '1px solid rgba(0,0,0,0.1)', transition: 'all 0.3s' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: isLight ? 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, transparent 60%)' : 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 60%)', pointerEvents: 'none' }} />
                    
                    {piece && (
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '8px', transform: selected ? 'translateZ(40px) scale(1.1)' : 'translateZ(25px)', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', animation: selected ? 'float 2s ease-in-out infinite' : 'none', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.6))' }}>
                        <Piece3D piece={piece} isBlack={isBlackPiece(piece)} />
                      </div>
                    )}
                    
                    {validMove && (
                      <div style={{ position: 'absolute', top: '50%', left: '50%', width: '20px', height: '20px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(167, 139, 250, 0.8) 0%, rgba(167, 139, 250, 0.3) 100%)', transform: 'translate(-50%, -50%) translateZ(15px)', boxShadow: '0 4px 12px rgba(167, 139, 250, 0.6)', border: '2px solid rgba(255,255,255,0.6)', animation: 'pulse 2s ease-in-out infinite' }} />
                    )}
                    
                    {selected && (
                      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(circle at center, rgba(167, 139, 250, 0.3) 0%, transparent 70%)', pointerEvents: 'none', animation: 'pulse 2s ease-in-out infinite' }} />
                    )}
                  </div>
                )
              }))}
            </div>
            
            <div style={{ position: 'absolute', top: 0, left: 0, width: '560px', height: '280px', background: 'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 100%)', transform: 'translateZ(5px)', pointerEvents: 'none', borderRadius: '4px 4px 0 0' }} />
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '50px', flexWrap: 'wrap' }}>
            <button onClick={() => setRotation(p => ({ ...p, x: Math.max(-90, p.x - 15) }))} style={{ padding: '14px 24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', cursor: 'pointer', boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)', transition: 'all 0.3s' }}>⬆ Inclinar Cima</button>
            <button onClick={() => setRotation(p => ({ ...p, x: Math.min(90, p.x + 15) }))} style={{ padding: '14px 24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', cursor: 'pointer', boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)', transition: 'all 0.3s' }}>⬇ Inclinar Baixo</button>
            <button onClick={() => setRotation(p => ({ ...p, y: Math.max(-90, p.y - 15) }))} style={{ padding: '14px 24px', background: 'linear-gradient(135deg, #f093fb, #f5576c)', border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', cursor: 'pointer', boxShadow: '0 6px 20px rgba(240, 147, 251, 0.4)', transition: 'all 0.3s' }}>⬅ Girar Esquerda</button>
            <button onClick={() => setRotation(p => ({ ...p, y: Math.min(90, p.y + 15) }))} style={{ padding: '14px 24px', background: 'linear-gradient(135deg, #f093fb, #f5576c)', border: 'none', borderRadius: '12px', color: 'white', fontWeight: '700', cursor: 'pointer', boxShadow: '0 6px 20px rgba(240, 147, 251, 0.4)', transition: 'all 0.3s' }}>➡ Girar Direita</button>
            <button onClick={() => setRotation({ x: 35, y: -25 })} style={{ padding: '14px 28px', background: 'linear-gradient(135deg, #fa709a, #fee140)', border: 'none', borderRadius: '12px', color: '#fff', fontWeight: '700', cursor: 'pointer', boxShadow: '0 6px 20px rgba(250, 112, 154, 0.4)', transition: 'all 0.3s' }}>🔄 Resetar Vista</button>
          </div>
        </div>
      </div>
      
      {selectedPiece && (
        <div style={{ marginTop: '50px', padding: '30px', background: 'linear-gradient(135deg, rgba(20, 20, 20, 0.98), rgba(30, 30, 30, 0.98))', borderRadius: '24px', textAlign: 'center', boxShadow: '0 25px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(167, 139, 250, 0.3)', border: '1px solid rgba(167, 139, 250, 0.3)', maxWidth: '550px' }}>
          <div style={{ fontSize: '80px', marginBottom: '25px', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.8))', display: 'flex', justifyContent: 'center', height: '80px' }}>
            <Piece3D piece={board[selectedPiece.row][selectedPiece.col]} isBlack={isBlackPiece(board[selectedPiece.row][selectedPiece.col])} />
          </div>
          <div style={{ background: 'linear-gradient(135deg, rgba(167, 139, 250, 0.1), rgba(236, 72, 153, 0.1))', padding: '20px', borderRadius: '16px', marginBottom: '20px', border: '1px solid rgba(167, 139, 250, 0.2)' }}>
            <p style={{ marginBottom: '12px', color: '#a78bfa', fontWeight: '600', fontSize: '1.1rem' }}>Peça Selecionada</p>
            <p style={{ color: '#fff', fontWeight: '700', fontSize: '1.3rem', letterSpacing: '2px' }}>{validMoves.join(' • ')}</p>
          </div>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.7)', fontStyle: 'italic' }}>
            Clique em um quadrado <span style={{ color: '#a78bfa', fontWeight: '700' }}>roxo</span> para mover a peça
          </p>
        </div>
      )}
    </div>
  )
}