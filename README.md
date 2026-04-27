# MageChess Web ♟️✨

Frontend web do jogo de xadrez online com **gráficos 3D realistas**, desenvolvido com React, TypeScript e Three.js.

## 🎮 Características Principais

### 🎯 Tabuleiro 3D Realista com Three.js
- **Renderização WebGL**: Gráficos 3D de alta qualidade, similar ao Chess Titans do Windows 7
- **Peças 3D Modeladas**: Cada peça é construída com geometrias 3D realistas:
  - Peão: Base + corpo cilíndrico + cabeça esférica
  - Torre: Base + corpo + topo com ameias
  - Cavalo: Base + corpo inclinado + cabeça com orelha
  - Bispo: Base + corpo cônico + esfera + cruz
  - Rainha: Base + corpo + coroa com 8 pontas
  - Rei: Base + corpo + coroa + cruz no topo
- **Iluminação Dinâmica**: 
  - Luz ambiente para iluminação geral
  - Luzes direcionais com sombras projetadas
  - Luz pontual roxa para efeito mágico
- **Materiais Realistas**: 
  - Peças com material MeshStandardMaterial
  - Reflexos e rugosidade ajustados
  - Cores: preto (#1a1a1a) e branco (#f5f5f5)
- **Moldura de Madeira**: Base em madeira escura com gradientes realistas

### 🎮 Controles Interativos
- **Rotação Orbital**: Arraste o mouse para rotacionar o tabuleiro em qualquer direção
- **Zoom Dinâmico**: Use o scroll do mouse para aproximar/afastar (8-25 unidades)
- **Câmera Suave**: Transições suaves com controle de ângulo theta e phi
- **Seleção de Peças**: Clique nas peças para selecioná-las e movê-las
- **Grid de Controle**: Interface 2D auxiliar para seleção rápida

### 🎨 Design Mágico Dark Theme
- **Background Preto Elegante** (#0a0a0a) com efeitos de partículas
- **Gradientes Roxos e Rosa** (tema mágico)
- **Efeitos de Brilho** e iluminação dinâmica
- **Animações Suaves** em todos os elementos
- **Grid Sutil** no background
- **Glow Effect** rotativo

### 🔐 Sistema Completo
- **Tela de Login**: Design moderno com tema dark
- **Dashboard**: Lista de salas com cards dark e efeitos hover
- **Sistema de Salas**: Crie ou entre em salas para jogar
- **Chat em Tempo Real**: Converse com seu oponente durante a partida
- **Sistema de Pontuação**: Acompanhe seu ranking
- **Menu de Usuário**: Avatar, perfil e configurações

## 🚀 Como Executar

```bash
cd magechess
npm install
npm run dev
```

Acesse: `http://localhost:5173`

## 🛠️ Tecnologias

- **React 19** - Framework UI
- **TypeScript** - Tipagem estática
- **Three.js** - Renderização 3D WebGL
- **Vite** - Build tool ultra-rápido
- **React Router** - Navegação SPA
- **Lucide React** - Ícones modernos

## 📦 Build para Produção

```bash
npm run build
npm run preview
```

## 🎨 Recursos Visuais 3D

### Renderização
- **WebGL Renderer** com antialiasing
- **Shadow Mapping** PCF Soft Shadows (2048x2048)
- **Pixel Ratio** adaptativo para telas Retina
- **Fog** para profundidade atmosférica

### Iluminação
- **Ambient Light** (0.4 intensidade) - iluminação base
- **Directional Light 1** (0.8 intensidade) - luz principal com sombras
- **Directional Light 2** (0.3 intensidade, roxa) - luz de preenchimento
- **Point Light** (0.5 intensidade, roxa) - luz mágica central

### Materiais
- **MeshStandardMaterial** para peças (PBR)
- **Roughness**: 0.4 (semi-brilhante)
- **Metalness**: 0.3 (levemente metálico)
- **Cast/Receive Shadows**: Todas as peças e quadrados

### Câmera
- **Perspective Camera** (FOV 50°)
- **Controle Orbital** com limites:
  - Theta: 360° (rotação horizontal livre)
  - Phi: 0.1 a 89.9° (evita inversão)
  - Radius: 8 a 25 unidades (zoom)

## 🎯 Controles

### Mouse
- **Arrastar**: Rotaciona o tabuleiro (theta e phi)
- **Scroll**: Zoom in/out
- **Clique**: Seleciona e move peças

### Interface
- **Grid 8x8**: Seleção rápida de peças
- **Indicadores Visuais**: Peças selecionadas destacadas
- **Instruções**: Dicas de controle na tela

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── ChessBoard3D.tsx    # Tabuleiro 3D com Three.js ⭐
│   ├── ChessBoard.tsx      # Versão CSS 3D (backup)
│   ├── Chat.tsx           # Chat dark theme
│   ├── CreateRoomModal.tsx # Modal de criação
│   ├── RoomList.tsx       # Lista de salas
│   └── UserMenu.tsx       # Menu dropdown
├── contexts/
│   └── AuthContext.tsx    # Autenticação
├── pages/
│   ├── LoginPage.tsx      # Login dark
│   ├── DashboardPage.tsx  # Dashboard
│   └── GamePage.tsx       # Jogo com 3D
├── App.tsx               # Rotas
├── App.css              # Estilos dark theme
└── main.tsx             # Entry point
```

## 🎨 Paleta de Cores

- **Background**: #0a0a0a (preto profundo)
- **Cards**: rgba(20, 20, 20, 0.9)
- **Bordas**: rgba(138, 43, 226, 0.3) (roxo mágico)
- **Texto**: #fff / rgba(255, 255, 255, 0.8)
- **Accent**: #a78bfa (roxo claro)
- **Peças Brancas**: #f5f5f5
- **Peças Pretas**: #1a1a1a
- **Quadrados Claros**: #f0f0f0
- **Quadrados Escuros**: #2a2a2a
- **Moldura**: #3d2817 (madeira escura)

## 🔮 Funcionalidades Futuras

- [ ] Integração com backend real
- [ ] Multiplayer online com WebSockets
- [ ] Timer de partida com relógio
- [ ] Histórico de movimentos com notação algébrica
- [ ] Análise de jogadas com engine
- [ ] Diferentes temas de tabuleiro (mármore, vidro, metal)
- [ ] Modelos 3D importados (GLTF/GLB)
- [ ] Efeitos de partículas ao capturar peças
- [ ] Sons de movimento e captura
- [ ] Replay de partidas com animação

## 📊 Dados Mockados

O projeto utiliza dados mockados para demonstração:

- **Usuário**: Qualquer nome/senha funciona
- **Salas**: 4 salas pré-criadas
- **Partidas**: Movimentos simulados no cliente
- **Chat**: Mensagens iniciais pré-definidas

## 🎭 Inspiração

O MageChess foi inspirado no **Chess Titans** do Windows 7, trazendo:
- Gráficos 3D realistas
- Peças modeladas com geometrias
- Iluminação e sombras dinâmicas
- Controles intuitivos de câmera
- Visual elegante e profissional

Combinado com um tema mágico moderno:
- Cores roxas e rosa
- Efeitos de brilho
- Background escuro
- Animações suaves

---

Desenvolvido com ❤️ e ✨ magia | Powered by Three.js & React
