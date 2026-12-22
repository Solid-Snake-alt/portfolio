import './style.css';
import { scene, camera, renderer } from './three/scene.js';
import { createSculpt } from './three/structure.js';
import "./projects/projects.js";

const sculpture = createSculpt();
scene.add(sculpture);

sculpture.position.set(0.25, 0, 0);

let previousTime = 0;

function animate(currentTime) {
    requestAnimationFrame(animate);

    const delta = (currentTime - previousTime) / 1000;
    previousTime = currentTime;

    sculpture.rotation.y += delta * 0.35;
    sculpture.rotation.x += delta * 0.12;

    renderer.render(scene, camera);
}

requestAnimationFrame(animate);
