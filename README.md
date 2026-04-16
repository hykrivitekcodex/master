# 3D Car Racing Game

A feature-rich 3D car racing game built with Three.js and packaged with Electron. Features multiple car models, track environments, realistic physics, and drift mechanics.

## Features

- **5 Car Models:**
  - BMW M8 Competition
  - Ferrari 296 GTB
  - Hyundai Veloster Sport
  - Subaru Rally Car
  - Toyota Land Cruiser 200

- **3 Track Environments:**
  - City Road - Urban setting with buildings and street lights
  - Highway - Wide highway with grass and barriers
  - Mountain Pass - Rocky terrain with snow-capped mountains

- **Gameplay Features:**
  - Realistic car physics with acceleration, braking, and steering
  - Drift mechanics (hold Shift)
  - Damage system with health and performance penalties
  - Speedometer with animated needle
  - Wheel rotation animation
  - Chase camera with smooth following

- **Controls:**
  - WASD / Arrow Keys - Drive
  - Space - Brake
  - Shift - Drift
  - 1-5 - Quick car change
  - Click car button - Cycle through cars

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm

### Setup
```bash
# Install dependencies
npm install

# Run development server
npm start

# Build for production
npm run build
```

## Building the EXE

The game is packaged as a Windows executable using Electron and electron-packager.

```bash
# Build the executable
npm run build

# The built app will be in the dist/ directory
```

## Project Structure

```
car-game-3d/
├── index.html          # Main HTML file
├── style.css           # Game styling
├── game.js             # Game logic and Three.js setup
├── main.js             # Electron main process
├── package.json        # Project dependencies and scripts
├── bmw-m8.glb          # BMW M8 3D model
├── ferrari-296.glb     # Ferrari 296 GTB 3D model
├── hyundai-veloster.glb # Hyundai Veloster 3D model
├── subaru-rally.glb    # Subaru Rally Car 3D model
└── toyota-landcruiser.glb # Toyota Land Cruiser 3D model
```

## Technologies

- **Three.js** - 3D rendering engine
- **Electron** - Desktop application framework
- **GLTFLoader** - 3D model loading
- **electron-packager** - EXE packaging

## License

MIT License

## Credits

- Car models from various sources (converted to GLB format)
- Built with Three.js and Electron
