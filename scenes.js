// Scene creation functions
import { tracks } from './tracks.js';

export function clearScene(scene, playerCar) {
    const objectsToRemove = [];
    scene.traverse((child) => {
        if (child.isMesh && child !== playerCar) {
            objectsToRemove.push(child);
        }
    });
    objectsToRemove.forEach(obj => scene.remove(obj));
}

export function createBuilding(x, z, height, width, depth, color) {
    const building = new THREE.Group();
    
    const geometry = new THREE.BoxGeometry(width, height, depth);
    const material = new THREE.MeshStandardMaterial({ 
        color: color,
        roughness: 0.8
    });
    const body = new THREE.Mesh(geometry, material);
    body.position.y = height / 2;
    body.castShadow = true;
    building.add(body);
    
    const windowGeometry = new THREE.BoxGeometry(width * 0.9, height * 0.8, depth * 1.1);
    const windowMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x87ceeb,
        roughness: 0.2,
        metalness: 0.8,
        emissive: 0x87ceeb,
        emissiveIntensity: 0.3
    });
    const windows = new THREE.Mesh(windowGeometry, windowMaterial);
    windows.position.y = height * 0.4;
    building.add(windows);
    
    building.position.set(x, 0, z);
    return building;
}

export function createTree(x, z) {
    const tree = new THREE.Group();
    
    const trunkGeometry = new THREE.CylinderGeometry(0.5, 0.8, 4, 8);
    const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513 });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.y = 2;
    trunk.castShadow = true;
    tree.add(trunk);
    
    const leavesGeometry = new THREE.ConeGeometry(3, 8, 8);
    const leavesMaterial = new THREE.MeshStandardMaterial({ color: 0x228b22 });
    const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
    leaves.position.y = 7;
    leaves.castShadow = true;
    tree.add(leaves);
    
    tree.position.set(x, 0, z);
    return tree;
}

export function createStreetLight(x, z, scene) {
    const light = new THREE.Group();
    
    const poleGeometry = new THREE.CylinderGeometry(0.2, 0.2, 8, 8);
    const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const pole = new THREE.Mesh(poleGeometry, poleMaterial);
    pole.position.y = 4;
    light.add(pole);
    
    const lampGeometry = new THREE.BoxGeometry(1, 0.3, 1);
    const lampMaterial = new THREE.MeshStandardMaterial({ color: 0xffffaa, emissive: 0xffffaa, emissiveIntensity: 0.5 });
    const lamp = new THREE.Mesh(lampGeometry, lampMaterial);
    lamp.position.y = 8;
    light.add(lamp);
    
    light.position.set(x, 0, z);
    scene.add(light);
}

export function createBarrier(x, z, scene) {
    const barrierGeometry = new THREE.BoxGeometry(0.5, 1, 3);
    const barrierMaterial = new THREE.MeshStandardMaterial({ color: 0xff4444 });
    const barrier = new THREE.Mesh(barrierGeometry, barrierMaterial);
    barrier.position.set(x, 0.5, z);
    barrier.castShadow = true;
    scene.add(barrier);
}

export function createMountain(x, z, scene) {
    const mountain = new THREE.Group();
    
    const height = 30 + Math.random() * 40;
    const mountainGeometry = new THREE.ConeGeometry(25 + Math.random() * 20, height, 8);
    const mountainMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x6b5344,
        roughness: 1
    });
    const mountainMesh = new THREE.Mesh(mountainGeometry, mountainMaterial);
    mountainMesh.position.y = height / 2;
    mountainMesh.castShadow = true;
    mountain.add(mountainMesh);
    
    if (height > 50) {
        const snowGeometry = new THREE.ConeGeometry(8, height * 0.2, 8);
        const snowMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
        const snow = new THREE.Mesh(snowGeometry, snowMaterial);
        snow.position.y = height * 0.9;
        mountain.add(snow);
    }
    
    mountain.position.set(x, 0, z);
    scene.add(mountain);
}

export function createPineTree(x, z, scene) {
    const tree = new THREE.Group();
    
    const trunkGeometry = new THREE.CylinderGeometry(0.4, 0.6, 5, 8);
    const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x4a3728 });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.y = 2.5;
    trunk.castShadow = true;
    tree.add(trunk);
    
    for (let i = 0; i < 4; i++) {
        const leavesGeometry = new THREE.ConeGeometry(3 - i * 0.5, 6 - i, 8);
        const leavesMaterial = new THREE.MeshStandardMaterial({ color: 0x1a4d1a });
        const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
        leaves.position.y = 5 + i * 2;
        leaves.castShadow = true;
        tree.add(leaves);
    }
    
    tree.position.set(x, 0, z);
    scene.add(tree);
}

export function createGuardRail(x, z, scene) {
    const rail = new THREE.Group();
    
    const postGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1.5, 8);
    const postMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const post = new THREE.Mesh(postGeometry, postMaterial);
    post.position.y = 0.75;
    rail.add(post);
    
    const railGeometry = new THREE.BoxGeometry(2, 0.1, 0.1);
    const railMaterial = new THREE.MeshStandardMaterial({ color: 0xff4444 });
    const railMesh = new THREE.Mesh(railGeometry, railMaterial);
    railMesh.position.y = 1.4;
    rail.add(railMesh);
    
    rail.position.set(x, 0, z);
    scene.add(rail);
}

export function createCityRoadScene(scene) {
    const track = tracks.city;
    
    const groundGeometry = new THREE.PlaneGeometry(1000, 2000);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
        color: track.groundColor,
        roughness: 0.8
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const roadGeometry = new THREE.PlaneGeometry(track.roadWidth, 2000);
    const roadMaterial = new THREE.MeshStandardMaterial({ 
        color: track.roadColor,
        roughness: 0.9
    });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.y = 0.01;
    road.receiveShadow = true;
    scene.add(road);

    for (let i = -1000; i < 1000; i += 20) {
        const lineGeometry = new THREE.PlaneGeometry(0.3, 8);
        const lineMaterial = new THREE.MeshStandardMaterial({ color: 0xffff00 });
        const line = new THREE.Mesh(lineGeometry, lineMaterial);
        line.rotation.x = -Math.PI / 2;
        line.position.set(0, 0.02, i);
        scene.add(line);
    }

    const edgeGeometry = new THREE.PlaneGeometry(1, 2000);
    const edgeMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const leftEdge = new THREE.Mesh(edgeGeometry, edgeMaterial);
    leftEdge.rotation.x = -Math.PI / 2;
    leftEdge.position.set(-track.roadWidth / 2 - 0.5, 0.02, 0);
    scene.add(leftEdge);
    const rightEdge = new THREE.Mesh(edgeGeometry, edgeMaterial);
    rightEdge.rotation.x = -Math.PI / 2;
    rightEdge.position.set(track.roadWidth / 2 + 0.5, 0.02, 0);
    scene.add(rightEdge);

    const buildingColors = [0x8b4513, 0xa0522d, 0xcd853f, 0xd2691e, 0x808080, 0x696969];
    for (let i = -800; i < 800; i += 100) {
        const side = Math.random() > 0.5 ? 1 : -1;
        const xPos = side * (25 + Math.random() * 40);
        const color = buildingColors[Math.floor(Math.random() * buildingColors.length)];
        const building = createBuilding(xPos, i, 20 + Math.random() * 30, 25 + Math.random() * 35, 15 + Math.random() * 15, color);
        scene.add(building);
    }

    for (let i = -800; i < 800; i += 100) {
        createStreetLight(-track.roadWidth / 2 - 5, i, scene);
        createStreetLight(track.roadWidth / 2 + 5, i, scene);
    }
}

export function createHighwayScene(scene) {
    const track = tracks.highway;
    
    const groundGeometry = new THREE.PlaneGeometry(1000, 2000);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
        color: track.groundColor,
        roughness: 0.9
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const roadGeometry = new THREE.PlaneGeometry(track.roadWidth, 2000);
    const roadMaterial = new THREE.MeshStandardMaterial({ 
        color: track.roadColor,
        roughness: 0.8
    });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.y = 0.01;
    road.receiveShadow = true;
    scene.add(road);

    for (let i = -1000; i < 1000; i += 30) {
        const lineGeometry = new THREE.PlaneGeometry(0.3, 15);
        const lineMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
        const line = new THREE.Mesh(lineGeometry, lineMaterial);
        line.rotation.x = -Math.PI / 2;
        line.position.set(0, 0.02, i);
        scene.add(line);
    }

    for (let i = -1000; i < 1000; i += 10) {
        createBarrier(-track.roadWidth / 2 - 1, i, scene);
        createBarrier(track.roadWidth / 2 + 1, i, scene);
    }

    for (let i = -800; i < 800; i += 60) {
        const side = Math.random() > 0.5 ? 1 : -1;
        const xPos = side * (50 + Math.random() * 50);
        const tree = createTree(xPos, i);
        scene.add(tree);
    }
}

export function createMountainPassScene(scene) {
    const track = tracks.mountain;
    
    const groundGeometry = new THREE.PlaneGeometry(1000, 2000);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
        color: track.groundColor,
        roughness: 1
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const roadGeometry = new THREE.PlaneGeometry(track.roadWidth, 2000);
    const roadMaterial = new THREE.MeshStandardMaterial({ 
        color: track.roadColor,
        roughness: 1
    });
    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.y = 0.01;
    road.receiveShadow = true;
    scene.add(road);

    for (let i = -800; i < 800; i += 80) {
        const side = Math.random() > 0.5 ? 1 : -1;
        const xPos = side * (30 + Math.random() * 40);
        createMountain(xPos, i, scene);
    }

    for (let i = -800; i < 800; i += 50) {
        const side = Math.random() > 0.5 ? 1 : -1;
        const xPos = side * (20 + Math.random() * 25);
        createPineTree(xPos, i, scene);
    }

    for (let i = -1000; i < 1000; i += 20) {
        createGuardRail(-track.roadWidth / 2 + 1, i, scene);
        createGuardRail(track.roadWidth / 2 - 1, i, scene);
    }
}

export function loadTrack(trackType, scene, playerCar) {
    clearScene(scene, playerCar);
    switch(trackType) {
        case 'city':
            createCityRoadScene(scene);
            break;
        case 'highway':
            createHighwayScene(scene);
            break;
        case 'mountain':
            createMountainPassScene(scene);
            break;
        default:
            createCityRoadScene(scene);
    }
}
