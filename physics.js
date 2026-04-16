// Car physics configuration
export const carPhysics = {
    speed: 0,
    maxSpeed: 1.5,
    acceleration: 0.05,
    deceleration: 0.03,
    brakeForce: 0.12,
    turnSpeed: 0.035,
    rotation: 0,
    velocity: null,
    angularVelocity: 0,
    driftFactor: 0,
    health: 100,
    isDrifting: false
};

// Initialize physics
export function initPhysics() {
    carPhysics.velocity = new THREE.Vector3();
    carPhysics.speed = 0;
    carPhysics.rotation = 0;
    carPhysics.angularVelocity = 0;
    carPhysics.driftFactor = 0;
    carPhysics.health = 100;
    carPhysics.isDrifting = false;
}

// Damage system
export const damageVisuals = {
    damagedParts: [],
    smokeParticles: []
};

export function createSmokeParticle() {
    const geometry = new THREE.SphereGeometry(0.3, 8, 8);
    const material = new THREE.MeshBasicMaterial({ 
        color: 0x444444,
        transparent: true,
        opacity: 0.6
    });
    const particle = new THREE.Mesh(geometry, material);
    return particle;
}

export function applyDamage(amount) {
    carPhysics.health = Math.max(0, carPhysics.health - amount);
    
    if (carPhysics.health < 50 && damageVisuals.smokeParticles.length < 5) {
        const smoke = createSmokeParticle();
        smoke.position.copy(playerCar.position);
        smoke.position.y = 1.5;
        smoke.position.z -= 2;
        scene.add(smoke);
        damageVisuals.smokeParticles.push(smoke);
    }
    
    if (carPhysics.health < 30) {
        carPhysics.maxSpeed *= 0.8;
    }
    
    if (carPhysics.health < 10) {
        carPhysics.maxSpeed *= 0.5;
    }
}

export function updateDamageVisuals() {
    damageVisuals.smokeParticles.forEach((smoke, index) => {
        smoke.position.y += 0.05;
        smoke.material.opacity -= 0.01;
        if (smoke.material.opacity <= 0) {
            scene.remove(smoke);
            damageVisuals.smokeParticles.splice(index, 1);
        }
    });
}
