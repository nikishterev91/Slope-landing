import * as THREE from 'three/webgpu';

export async function createRenderer(container) {
    // If not supported WebGPURenderer falls back to WebGL 2 backend
    const renderer = new THREE.WebGPURenderer({ antialias: true });

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);

    container.appendChild(renderer.domElement);

    // Manual approach to ensure the renderer is initialized when rendering the first frame, so I can
    // have controls over setAnimationLoop()
    await renderer.init();

    return renderer;
}
