import * as THREE from 'three';

export function createSculpt() {
    //sculpture in a group:-
    const sculpture = new THREE.Group();

    //torus knot thing:-
    const torusMaterial = new THREE.MeshStandardMaterial({
        color: 0xb6aaa0,
        metalness: 1.0,
        roughness: 0.12
    });

    const torusGeometry = new THREE.TorusKnotGeometry(
        0.85,
        0.22,
        160,
        20,
        2,
        3
    );

    const torus = new THREE.Mesh (
        torusGeometry,
        torusMaterial
    );

    sculpture.add(torus);

    //icosahedron thing:-  
    const icoMaterial = new THREE.MeshStandardMaterial({
        color: 0x777d83,
        metalness: 0.80,
        roughness: 0.20,
        flatShading: true
    });

    //https://threejs.org/docs/#IcosahedronGeometry
    const icoGeometry = new THREE.IcosahedronGeometry(
        0.29,
        1
    );

    const icosahedron = new THREE.Mesh (
        icoGeometry,
        icoMaterial
    );

    icosahedron.position.set(1.55, 0.75, 0.2);

    sculpture.add(icosahedron);

    //cool sphere:-
    const sphereMaterial = new THREE.MeshStandardMaterial ({
        color: 0xd5c9bb,
        metalness: 0.42,
        roughness: 0.18
    });

    const sphereGeometery = new THREE.SphereGeometry(
        0.18,
        32,
        32
    );

    const sphere = new THREE.Mesh(
        sphereGeometery,
        sphereMaterial
    );

    sphere.position.set(-1.1, -0.8, 0.3);

    sculpture.add(sphere);

    return sculpture;
};
