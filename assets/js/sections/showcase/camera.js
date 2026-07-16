import * as THREE from 'three';

export function createCamera(container) {
    const width = container.clientWidth;
    const height = container.clientHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);

    camera.near = 0.05;
    camera.far = 500;

    camera.position.set(0, 0, 0);


    return camera;
}
