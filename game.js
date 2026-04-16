// Import modules
import { cars, carKeys } from './cars.js';
import { tracks, trackKeys } from './tracks.js';
import { carPhysics, initPhysics, damageVisuals, applyDamage, updateDamageVisuals } from './physics.js';
import { loadTrack, clearScene } from './scenes.js';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB);
scene.fog = new THREE.Fog(0x87CEEB, 50, 500);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 8, 15);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
document.getElementById('gameCanvas').appendChild(renderer.domElement);

// Enhanced lighting
const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
sunLight.position.set(100, 150, 50);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 4096;
sunLight.shadow.mapSize.height = 4096;
sunLight.shadow.camera.near = 0.5;
sunLight.shadow.camera.far = 500;
sunLight.shadow.camera.left = -200;
sunLight.shadow.camera.right = 200;
sunLight.shadow.camera.top = 200;
sunLight.shadow.camera.bottom = -200;
scene.add(sunLight);

// Initialize physics
initPhysics();

// Load initial scene for menu background
loadTrack('city', scene, null);

// Load BMW M8 model
const loader = new THREE.GLTFLoader();
let playerCar;
let currentCar = 'bmw';

let carWheels = {
    frontLeft: null,
    frontRight: null,
    rearLeft: null,
    rearRight: null
};

function loadCar(carType) {
    if (playerCar) {
        scene.remove(playerCar);
    }
    
    loader.load(cars[carType].file, (gltf) => {
        playerCar = gltf.scene;
        playerCar.scale.set(cars[carType].scale, cars[carType].scale, cars[carType].scale);
        playerCar.position.y = 0.8;
        playerCar.castShadow = true;
        
        // Reset wheels
        carWheels = { frontLeft: null, frontRight: null, rearLeft: null, rearRight: null };
        
        // Find wheels in the model
        playerCar.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
                
                // Try to identify wheels by name or position
                const name = child.name.toLowerCase();
                if (name.includes('wheel') || name.includes('rim') || name.includes('tire')) {
                    // Determine wheel position based on world position
                    const pos = child.position;
                    if (pos.z > 0) {
                        if (pos.x < 0) carWheels.frontLeft = child;
                        else carWheels.frontRight = child;
                    } else {
                        if (pos.x < 0) carWheels.rearLeft = child;
                        else carWheels.rearRight = child;
                    }
                }
            }
        });
        
        scene.add(playerCar);
    }, undefined, (error) => {
        console.error('Error loading car model:', error);
        playerCar = createProceduralCar();
        scene.add(playerCar);
    });
}

loadCar('bmw');

// Fallback procedural car
function createProceduralCar() {
    const car = new THREE.Group();

    const bodyGeometry = new THREE.BoxGeometry(2.5, 1, 5);
    const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x0066cc,
        metalness: 0.9,
        roughness: 0.1
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.5;
    body.castShadow = true;
    car.add(body);

    const roofGeometry = new THREE.BoxGeometry(2, 0.8, 2.5);
    const roof = new THREE.Mesh(roofGeometry, bodyMaterial);
    roof.position.set(0, 1.7, -0.5);
    roof.castShadow = true;
    car.add(roof);

    return car;
}

// Controls
const keys = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    brake: false,
    drift: false
};

document.addEventListener('keydown', (e) => {
    if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.forward = true;
    if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.backward = true;
    if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.left = true;
    if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.right = true;
    if (e.code === 'Space') keys.brake = true;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.drift = true;
    if (e.code === 'Key1') {
        currentCar = 'bmw';
        loadCar('bmw');
        updateCarChangeButton();
    }
    if (e.code === 'Key2') {
        currentCar = 'ferrari';
        loadCar('ferrari');
        updateCarChangeButton();
    }
    if (e.code === 'Key3') {
        currentCar = 'hyundai';
        loadCar('hyundai');
        updateCarChangeButton();
    }
    if (e.code === 'Key4') {
        currentCar = 'subaru';
        loadCar('subaru');
        updateCarChangeButton();
    }
    if (e.code === 'Key5') {
        currentCar = 'toyota';
        loadCar('toyota');
        updateCarChangeButton();
    }
});

document.addEventListener('keyup', (e) => {
    if (e.code === 'KeyW' || e.code === 'ArrowUp') keys.forward = false;
    if (e.code === 'KeyS' || e.code === 'ArrowDown') keys.backward = false;
    if (e.code === 'KeyA' || e.code === 'ArrowLeft') keys.left = false;
    if (e.code === 'KeyD' || e.code === 'ArrowRight') keys.right = false;
    if (e.code === 'Space') keys.brake = false;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys.drift = false;
});

// Game state
let gameState = 'menu';
let score = 0;
let gameTime = 0;
let selectedTrack = 'city';
let selectedCar = 'bmw';

function updateCarChangeButton() {
    const carChangeName = document.getElementById('carChangeName');
    if (carChangeName && cars[currentCar]) {
        carChangeName.textContent = cars[currentCar].name;
    }
}

// Startup menu functionality
document.addEventListener('DOMContentLoaded', () => {
    // Track selection
    const trackButtons = document.querySelectorAll('.track-btn');
    trackButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            trackButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedTrack = btn.dataset.track;
        });
    });

    // Car selection
    const carButtons = document.querySelectorAll('.car-btn');
    carButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            carButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedCar = btn.dataset.car;
        });
    });

    // Start game button
    const startGameBtn = document.getElementById('startGameBtn');
    if (startGameBtn) {
        startGameBtn.addEventListener('click', () => {
            document.getElementById('startupMenu').style.display = 'none';
            currentCar = selectedCar;
            loadTrack(selectedTrack, scene, playerCar);
            loadCar(selectedCar);
            updateCarChangeButton();
            gameState = 'playing';
        });
    }

    // Car change button in-game
    const carChangeBtn = document.getElementById('carChangeBtn');
    if (carChangeBtn) {
        carChangeBtn.addEventListener('click', () => {
            const carKeys = Object.keys(cars);
            const currentIndex = carKeys.indexOf(currentCar);
            const nextIndex = (currentIndex + 1) % carKeys.length;
            const nextCar = carKeys[nextIndex];
            currentCar = nextCar;
            loadCar(nextCar);
            
            // Update car change button name
            const carChangeName = document.getElementById('carChangeName');
            if (carChangeName) {
                carChangeName.textContent = cars[nextCar].name;
            }
        });
    }
});

// Enhanced car update with realistic physics and drift
function updateCar() {
    if (!playerCar) return;

    // Acceleration
    if (keys.forward) {
        carPhysics.speed = Math.min(carPhysics.speed + carPhysics.acceleration, carPhysics.maxSpeed);
    }
    if (keys.backward) {
        carPhysics.speed = Math.max(carPhysics.speed - carPhysics.acceleration, -carPhysics.maxSpeed * 0.5);
    }

    // Natural deceleration
    if (!keys.forward && !keys.backward) {
        if (carPhysics.speed > 0) {
            carPhysics.speed = Math.max(0, carPhysics.speed - carPhysics.deceleration);
        } else if (carPhysics.speed < 0) {
            carPhysics.speed = Math.min(0, carPhysics.speed + carPhysics.deceleration);
        }
    }

    // Braking
    if (keys.brake) {
        if (carPhysics.speed > 0) {
            carPhysics.speed = Math.max(0, carPhysics.speed - carPhysics.brakeForce);
        } else if (carPhysics.speed < 0) {
            carPhysics.speed = Math.min(0, carPhysics.speed + carPhysics.brakeForce);
        }
    }

    // Drift mechanics
    if (keys.drift && Math.abs(carPhysics.speed) > 1.5) {
        carPhysics.isDrifting = true;
        carPhysics.driftFactor = Math.min(0.3, carPhysics.driftFactor + 0.02);
        carPhysics.turnSpeed = 0.08; // Increased turn rate when drifting
        
        // Apply slight damage when drifting at high speed
        if (Math.abs(carPhysics.speed) > 2.5) {
            applyDamage(0.1);
        }
    } else {
        carPhysics.isDrifting = false;
        carPhysics.driftFactor = Math.max(0, carPhysics.driftFactor - 0.01);
        carPhysics.turnSpeed = 0.04;
    }

    // Steering with drift and speed-dependent turn rate
    const turnMultiplier = Math.min(1, Math.abs(carPhysics.speed) / carPhysics.maxSpeed);
    const driftMultiplier = carPhysics.isDrifting ? 1.5 : 1;
    
    if (keys.left && Math.abs(carPhysics.speed) > 0.1) {
        carPhysics.rotation += carPhysics.turnSpeed * turnMultiplier * driftMultiplier * (carPhysics.speed > 0 ? 1 : -1);
        carPhysics.angularVelocity = carPhysics.turnSpeed * turnMultiplier * driftMultiplier;
    }
    if (keys.right && Math.abs(carPhysics.speed) > 0.1) {
        carPhysics.rotation -= carPhysics.turnSpeed * turnMultiplier * driftMultiplier * (carPhysics.speed > 0 ? 1 : -1);
        carPhysics.angularVelocity = -carPhysics.turnSpeed * turnMultiplier * driftMultiplier;
    }

    // Apply drift to movement (slide effect)
    const driftSlide = carPhysics.driftFactor * Math.sin(carPhysics.rotation * 2) * carPhysics.speed;
    
    // Update car position
    playerCar.rotation.y = carPhysics.rotation;
    playerCar.position.x += Math.sin(carPhysics.rotation) * carPhysics.speed + driftSlide;
    playerCar.position.z += Math.cos(carPhysics.rotation) * carPhysics.speed;

    // Check collisions with road edges
    if (playerCar.position.x < -14 || playerCar.position.x > 14) {
        applyDamage(5);
        carPhysics.speed *= 0.5;
        // Push back onto road
        playerCar.position.x = Math.max(-14, Math.min(14, playerCar.position.x));
    }

    // Update damage visuals
    updateDamageVisuals();

    // Animate wheels
    const wheelRotationSpeed = carPhysics.speed * 0.5;
    
    // Rotate rear wheels for movement
    if (carWheels.rearLeft) carWheels.rearLeft.rotation.x += wheelRotationSpeed;
    if (carWheels.rearRight) carWheels.rearRight.rotation.x += wheelRotationSpeed;
    
    // Rotate front wheels for movement and steering
    if (carWheels.frontLeft) {
        carWheels.frontLeft.rotation.x += wheelRotationSpeed;
        // Turn front wheels based on steering
        const steerAngle = carPhysics.angularVelocity * 0.5;
        carWheels.frontLeft.rotation.y = steerAngle;
    }
    if (carWheels.frontRight) {
        carWheels.frontRight.rotation.x += wheelRotationSpeed;
        // Turn front wheels based on steering
        const steerAngle = carPhysics.angularVelocity * 0.5;
        carWheels.frontRight.rotation.y = steerAngle;
    }

    // Chase camera with drift compensation
    const cameraDistance = 15;
    const cameraHeight = 8;
    const cameraOffset = new THREE.Vector3(
        -Math.sin(carPhysics.rotation) * cameraDistance,
        cameraHeight,
        -Math.cos(carPhysics.rotation) * cameraDistance
    );
    
    const targetCameraPos = new THREE.Vector3(
        playerCar.position.x + cameraOffset.x,
        playerCar.position.y + cameraOffset.y,
        playerCar.position.z + cameraOffset.z
    );
    
    camera.position.lerp(targetCameraPos, 0.1);
    camera.lookAt(playerCar.position.x, playerCar.position.y + 1, playerCar.position.z);

    // Update UI
    const displaySpeed = Math.abs(Math.round(carPhysics.speed * 100));
    document.getElementById('speed').textContent = displaySpeed;
    document.getElementById('score').textContent = score;
    document.getElementById('time').textContent = Math.floor(gameTime);
    
    // Update speedometer
    const speedometerNeedle = document.getElementById('speedometerNeedle');
    const speedometerValue = document.getElementById('speedometerValue');
    if (speedometerNeedle && speedometerValue) {
        // Calculate needle rotation (-135deg to +135deg for 0 to max speed)
        const maxSpeedDisplay = 300;
        const speedRatio = Math.min(displaySpeed / maxSpeedDisplay, 1);
        const needleRotation = -135 + (speedRatio * 270);
        speedometerNeedle.style.transform = `translateX(-50%) rotate(${needleRotation}deg)`;
        speedometerValue.textContent = displaySpeed;
    }
    
    // Update car name and health in UI
    const carNameElement = document.getElementById('carName');
    const healthElement = document.getElementById('health');
    if (carNameElement) carNameElement.textContent = cars[currentCar].name;
    if (healthElement) {
        healthElement.textContent = Math.round(carPhysics.health) + '%';
        healthElement.style.color = carPhysics.health < 30 ? '#ff4444' : carPhysics.health < 60 ? '#ffaa00' : '#44ff44';
    }
}

// Game loop
let lastTime = 0;
function animate(currentTime) {
    requestAnimationFrame(animate);

    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    if (gameState === 'playing') {
        gameTime += deltaTime;
        score += Math.floor(Math.abs(carPhysics.speed) * deltaTime * 10);
        updateCar();
    }

    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start animation
animate(0);
