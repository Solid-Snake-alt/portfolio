import * as THREE from 'three';

//scene variable:-
const scene = new THREE.Scene();

//camera variable at co-ordinates:-
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0, 0, 5);

//container things:-
const renderer = new THREE.WebGLRenderer({alpha: true, antialias: true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
const container = document.getElementById("hero-canvas");
container.appendChild(renderer.domElement);

//size setting:-
function resizeScene() {
    const height = container.clientHeight;
    const width = container.clientWidth;

    camera.aspect = width/height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}
resizeScene();

//ambient light (all around the scene):-
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.5
);

scene.add(ambientLight);

//directional light (flowing from above):-
const directionalLight = new THREE.DirectionalLight(
    0xffffff,
    3
);

directionalLight.position.set(3, 4, 5);
scene.add(directionalLight);

//point light (radiating outward from a point below the origin):-
const pointLight = new THREE.PointLight(
    0xffffff,
    15
);

pointLight.position.set(-3, -2, 3);
scene.add(pointLight);

window.addEventListener('resize', resizeScene);

//exporting all the variables:-
export { scene, camera, renderer };