import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export function createControls(camera, renderer) {
    const controls = new OrbitControls(camera, renderer.domElement);

    controls.enableDamping = true;
    controls.dampingFactor = 0.5;

    controls.enablePan = false;
    controls.enableZoom = true;
    controls.enableRotate = true;

    controls.minDistance = 0.5;
    controls.maxDistance = 80;

    controls.target.set(0, 0, 0);
    controls.update();

    return controls;
}

