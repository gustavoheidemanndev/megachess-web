import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface ChessBoard3DProps {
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

export const ChessBoard3D = ({ onMove }: ChessBoard3DProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const piecesRef = useRef<Map<string, THREE.Group>>(new Map())
  const [board, setBoard] = useState(initialBoard)
  const [selectedPiece, setSelectedPiece] = useState<{ row: number; col: number } | null>(null)
  const mouseDownRef = useRef(false)
  const previousMouseRef = useRef({ x: 0, y: 0 })
  const cameraAngleRef = useRef({ theta: Math.PI / 4, phi: Math.PI / 3, radius: 15 })

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0a0a0a)
    scene.fog = new THREE.Fog(0x0a0a0a, 20, 50)
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      50,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    )
    updateCameraPosition(camera, cameraAngleRef.current)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambientLight)

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight1.position.set(5, 10, 5)
    directionalLight1.castShadow = true
    directionalLight1.shadow.mapSize.width = 2048
    directionalLight1.shadow.mapSize.height = 2048
    directionalLight1.shadow.camera.near = 0.5
    directionalLight1.shadow.camera.far = 50
    scene.add(directionalLight1)

    const directionalLight2 = new THREE.DirectionalLight(0xa78bfa, 0.3)
    directionalLight2.position.set(-5, 5, -5)
    scene.add(directionalLight2)

    const pointLight = new THREE.PointLight(0x8b5cf6, 0.5, 20)
    pointLight.position.set(0, 8, 0)
    scene.add(pointLight)

    // Create board
    createBoard(scene)

    // Create pieces
    createPieces(scene, board)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      renderer.render(scene, camera)
    }
    animate()

    // Mouse controls
    const handleMouseDown = (e: MouseEvent) => {
      mouseDownRef.current = true
      previousMouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseDownRef.current) return

      const deltaX = e.clientX - previousMouseRef.current.x
      const deltaY = e.clientY - previousMouseRef.current.y

      cameraAngleRef.current.theta -= deltaX * 0.005
      cameraAngleRef.current.phi = Math.max(
        0.1,
        Math.min(Math.PI / 2 - 0.1, cameraAngleRef.current.phi - deltaY * 0.005)
      )

      updateCameraPosition(camera, cameraAngleRef.current)
      camera.lookAt(0, 0, 0)

      previousMouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseUp = () => {
      mouseDownRef.current = false
    }

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      cameraAngleRef.current.radius = Math.max(
        8,
        Math.min(25, cameraAngleRef.current.radius + e.deltaY * 0.01)
      )
      updateCameraPosition(camera, cameraAngleRef.current)
      camera.lookAt(0, 0, 0)
    }

    renderer.domElement.addEventListener('mousedown', handleMouseDown)
    renderer.domElement.addEventListener('mousemove', handleMouseMove)
    renderer.domElement.addEventListener('mouseup', handleMouseUp)
    renderer.domElement.addEventListener('wheel', handleWheel, { passive: false })

    // Cleanup
    return () => {
      renderer.domElement.removeEventListener('mousedown', handleMouseDown)
      renderer.domElement.removeEventListener('mousemove', handleMouseMove)
      renderer.domElement.removeEventListener('mouseup', handleMouseUp)
      renderer.domElement.removeEventListener('wheel', handleWheel)
      containerRef.current?.removeChild(renderer.domElement)
      renderer.dispose()
    }
  }, [])

  const updateCameraPosition = (
    camera: THREE.PerspectiveCamera,
    angle: { theta: number; phi: number; radius: number }
  ) => {
    camera.position.x = angle.radius * Math.sin(angle.phi) * Math.cos(angle.theta)
    camera.position.y = angle.radius * Math.cos(angle.phi)
    camera.position.z = angle.radius * Math.sin(angle.phi) * Math.sin(angle.theta)
  }

  const createBoard = (scene: THREE.Scene) => {
    // Board base
    const boardGroup = new THREE.Group()

    // Frame
    const frameGeometry = new THREE.BoxGeometry(10, 0.5, 10)
    const frameMaterial = new THREE.MeshStandardMaterial({
      color: 0x3d2817,
      roughness: 0.7,
      metalness: 0.1
    })
    const frame = new THREE.Mesh(frameGeometry, frameMaterial)
    frame.position.y = -0.25
    frame.receiveShadow = true
    boardGroup.add(frame)

    // Squares
    const squareSize = 1
    const squareHeight = 0.1

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const isLight = (row + col) % 2 === 0
        const geometry = new THREE.BoxGeometry(squareSize, squareHeight, squareSize)
        const material = new THREE.MeshStandardMaterial({
          color: isLight ? 0xf0f0f0 : 0x2a2a2a,
          roughness: 0.6,
          metalness: 0.2
        })

        const square = new THREE.Mesh(geometry, material)
        square.position.x = (col - 3.5) * squareSize
        square.position.z = (row - 3.5) * squareSize
        square.position.y = 0
        square.receiveShadow = true
        square.castShadow = true

        boardGroup.add(square)
      }
    }

    scene.add(boardGroup)
  }

  const createPiece = (piece: string, isBlack: boolean): THREE.Group => {
    const group = new THREE.Group()
    const color = isBlack ? 0x1a1a1a : 0xf5f5f5

    const material = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.4,
      metalness: 0.3
    })

    const isPawn = piece === '♟' || piece === '♙'
    const isRook = piece === '♜' || piece === '♖'
    const isKnight = piece === '♞' || piece === '♘'
    const isBishop = piece === '♝' || piece === '♗'
    const isQueen = piece === '♛' || piece === '♕'
    const isKing = piece === '♚' || piece === '♔'

    // Base
    const baseGeometry = new THREE.CylinderGeometry(0.25, 0.3, 0.1, 32)
    const base = new THREE.Mesh(baseGeometry, material)
    base.position.y = 0.05
    base.castShadow = true
    group.add(base)

    if (isPawn) {
      const bodyGeometry = new THREE.CylinderGeometry(0.15, 0.2, 0.5, 32)
      const body = new THREE.Mesh(bodyGeometry, material)
      body.position.y = 0.35
      body.castShadow = true
      group.add(body)

      const headGeometry = new THREE.SphereGeometry(0.18, 32, 32)
      const head = new THREE.Mesh(headGeometry, material)
      head.position.y = 0.7
      head.castShadow = true
      group.add(head)
    } else if (isRook) {
      const bodyGeometry = new THREE.CylinderGeometry(0.22, 0.25, 0.6, 32)
      const body = new THREE.Mesh(bodyGeometry, material)
      body.position.y = 0.4
      body.castShadow = true
      group.add(body)

      const topGeometry = new THREE.CylinderGeometry(0.25, 0.22, 0.2, 32)
      const top = new THREE.Mesh(topGeometry, material)
      top.position.y = 0.8
      top.castShadow = true
      group.add(top)

      // Battlements
      for (let i = 0; i < 4; i++) {
        const battlementGeometry = new THREE.BoxGeometry(0.1, 0.15, 0.1)
        const battlement = new THREE.Mesh(battlementGeometry, material)
        const angle = (i * Math.PI) / 2
        battlement.position.x = Math.cos(angle) * 0.2
        battlement.position.z = Math.sin(angle) * 0.2
        battlement.position.y = 0.975
        battlement.castShadow = true
        group.add(battlement)
      }
    } else if (isKnight) {
      const bodyGeometry = new THREE.CylinderGeometry(0.2, 0.25, 0.4, 32)
      const body = new THREE.Mesh(bodyGeometry, material)
      body.position.y = 0.3
      body.castShadow = true
      group.add(body)

      const neckGeometry = new THREE.CylinderGeometry(0.12, 0.15, 0.4, 32)
      const neck = new THREE.Mesh(neckGeometry, material)
      neck.position.y = 0.6
      neck.rotation.z = Math.PI / 6
      neck.castShadow = true
      group.add(neck)

      const headGeometry = new THREE.BoxGeometry(0.25, 0.3, 0.2)
      const head = new THREE.Mesh(headGeometry, material)
      head.position.y = 0.85
      head.position.x = 0.1
      head.castShadow = true
      group.add(head)
    } else if (isBishop) {
      const bodyGeometry = new THREE.CylinderGeometry(0.15, 0.25, 0.6, 32)
      const body = new THREE.Mesh(bodyGeometry, material)
      body.position.y = 0.4
      body.castShadow = true
      group.add(body)

      const topGeometry = new THREE.SphereGeometry(0.18, 32, 32)
      const top = new THREE.Mesh(topGeometry, material)
      top.position.y = 0.85
      top.castShadow = true
      group.add(top)

      const crossGeometry = new THREE.BoxGeometry(0.05, 0.2, 0.05)
      const cross = new THREE.Mesh(crossGeometry, material)
      cross.position.y = 1.1
      cross.castShadow = true
      group.add(cross)
    } else if (isQueen) {
      const bodyGeometry = new THREE.CylinderGeometry(0.18, 0.25, 0.7, 32)
      const body = new THREE.Mesh(bodyGeometry, material)
      body.position.y = 0.45
      body.castShadow = true
      group.add(body)

      const crownBaseGeometry = new THREE.CylinderGeometry(0.2, 0.18, 0.15, 32)
      const crownBase = new THREE.Mesh(crownBaseGeometry, material)
      crownBase.position.y = 0.9
      crownBase.castShadow = true
      group.add(crownBase)

      // Crown points
      for (let i = 0; i < 8; i++) {
        const pointGeometry = new THREE.ConeGeometry(0.05, 0.2, 8)
        const point = new THREE.Mesh(pointGeometry, material)
        const angle = (i * Math.PI) / 4
        point.position.x = Math.cos(angle) * 0.18
        point.position.z = Math.sin(angle) * 0.18
        point.position.y = 1.1
        point.castShadow = true
        group.add(point)
      }
    } else if (isKing) {
      const bodyGeometry = new THREE.CylinderGeometry(0.2, 0.25, 0.8, 32)
      const body = new THREE.Mesh(bodyGeometry, material)
      body.position.y = 0.5
      body.castShadow = true
      group.add(body)

      const crownBaseGeometry = new THREE.CylinderGeometry(0.22, 0.2, 0.15, 32)
      const crownBase = new THREE.Mesh(crownBaseGeometry, material)
      crownBase.position.y = 1.0
      crownBase.castShadow = true
      group.add(crownBase)

      // Crown points
      for (let i = 0; i < 8; i++) {
        const pointGeometry = new THREE.ConeGeometry(0.05, 0.25, 8)
        const point = new THREE.Mesh(pointGeometry, material)
        const angle = (i * Math.PI) / 4
        point.position.x = Math.cos(angle) * 0.2
        point.position.z = Math.sin(angle) * 0.2
        point.position.y = 1.2
        point.castShadow = true
        group.add(point)
      }

      // Cross on top
      const crossVertGeometry = new THREE.BoxGeometry(0.05, 0.25, 0.05)
      const crossVert = new THREE.Mesh(crossVertGeometry, material)
      crossVert.position.y = 1.45
      crossVert.castShadow = true
      group.add(crossVert)

      const crossHorGeometry = new THREE.BoxGeometry(0.15, 0.05, 0.05)
      const crossHor = new THREE.Mesh(crossHorGeometry, material)
      crossHor.position.y = 1.45
      crossHor.castShadow = true
      group.add(crossHor)
    }

    return group
  }

  const createPieces = (scene: THREE.Scene, boardState: string[][]) => {
    piecesRef.current.forEach((piece) => scene.remove(piece))
    piecesRef.current.clear()

    boardState.forEach((row, ri) => {
      row.forEach((piece, ci) => {
        if (piece) {
          const isBlack = ['♜', '♞', '♝', '♛', '♚', '♟'].includes(piece)
          const pieceGroup = createPiece(piece, isBlack)
          pieceGroup.position.x = (ci - 3.5)
          pieceGroup.position.z = (ri - 3.5)
          pieceGroup.position.y = 0.1
          scene.add(pieceGroup)
          piecesRef.current.set(`${ri}-${ci}`, pieceGroup)
        }
      })
    })
  }

  const handleSquareClick = (row: number, col: number) => {
    const piece = board[row][col]
    if (selectedPiece) {
      const newBoard = [...board.map((r) => [...r])]
      newBoard[row][col] = newBoard[selectedPiece.row][selectedPiece.col]
      newBoard[selectedPiece.row][selectedPiece.col] = ''
      setBoard(newBoard)
      
      if (sceneRef.current) {
        createPieces(sceneRef.current, newBoard)
      }
      
      onMove('a1', 'a2')
      setSelectedPiece(null)
    } else if (piece) {
      setSelectedPiece({ row, col })
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      <div
        ref={containerRef}
        style={{
          width: '800px',
          height: '600px',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(138, 43, 226, 0.3)',
          border: '2px solid rgba(138, 43, 226, 0.3)',
          cursor: 'grab'
        }}
      />
      
      <div style={{ textAlign: 'center', color: '#fff' }}>
        <p style={{ fontSize: '1.1rem', marginBottom: '10px', color: '#a78bfa' }}>
          🖱️ Arraste para rotacionar • 🖱️ Scroll para zoom
        </p>
        {selectedPiece && (
          <p style={{ fontSize: '1rem', color: '#fff' }}>
            Peça selecionada: {board[selectedPiece.row][selectedPiece.col]} - Clique em um quadrado para mover
          </p>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 60px)', gap: '5px' }}>
        {board.map((row, ri) =>
          row.map((piece, ci) => {
            const isLight = (ri + ci) % 2 === 0
            const selected = selectedPiece?.row === ri && selectedPiece?.col === ci
            return (
              <button
                key={`${ri}-${ci}`}
                onClick={() => handleSquareClick(ri, ci)}
                style={{
                  width: '60px',
                  height: '60px',
                  background: selected
                    ? 'linear-gradient(135deg, #a78bfa, #ec4899)'
                    : isLight
                    ? 'linear-gradient(135deg, #f0f0f0, #e0e0e0)'
                    : 'linear-gradient(135deg, #2a2a2a, #1a1a1a)',
                  border: selected ? '3px solid #a78bfa' : '1px solid rgba(0,0,0,0.2)',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                  boxShadow: selected ? '0 0 20px rgba(167, 139, 250, 0.6)' : 'none'
                }}
              >
                {piece}
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}
