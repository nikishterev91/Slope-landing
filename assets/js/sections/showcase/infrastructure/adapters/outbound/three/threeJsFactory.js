
import * as THREE from 'three';
import { WebGPURenderer } from 'three/webgpu';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { getEnvironmentUrls } from "../assets/environmentRepository";
import { getDecoderPaths } from "../assets/decoderRepository";

/**
 *
 * @returns {SceneInstance}
 */
function createScene() {
    return new THREE.Scene();
}

/**
 *
 * @param container
 *
 * @returns {Promise<RendererInstance>}
 */
async function createRenderer(container) {
    // If not supported WebGPURenderer falls back to WebGL 2 backend
    const renderer = new WebGPURenderer({ antialias: true });
    await renderer.init();

    container.appendChild(renderer.domElement);

    return renderer;
}

/**
 * @param {RendererInstance} renderer
 *
 * @returns {GLTFLoaderInstance}
 */
function createLoader(renderer) {
    const decoderPaths = getDecoderPaths();
    const gltfLoader = new GLTFLoader();

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(decoderPaths.dracoDecoderPath);

    const ktx2Loader = new KTX2Loader();
    ktx2Loader.setTranscoderPath(decoderPaths.basisTranscoderPath);
    ktx2Loader.detectSupport(renderer);

    gltfLoader.setDRACOLoader(dracoLoader);
    gltfLoader.setKTX2Loader(ktx2Loader);
    gltfLoader.setMeshoptDecoder(MeshoptDecoder);

    return gltfLoader;
}

/**
 * @returns {PerspectiveCameraInstance}
 */
function createPerspectiveCamera() {
    return new THREE.PerspectiveCamera();
}

/**
 * @param {PerspectiveCameraInstance} perspectiveCamera
 * @param {RendererInstance} renderer
 *
 * @returns {OrbitControlsInstance}
 */
function createOrbitControls(perspectiveCamera, renderer) {
    return new OrbitControls(perspectiveCamera, renderer.domElement);
}

/**
 * @returns {Promise<{
 *     lightingTexture: LightingTexture,
 *     backgroundTexture: BackgroundTexture
 * }>}
 */
async function createTextures() {
    const environmentUrls = getEnvironmentUrls();
    const hdrLoader = new HDRLoader();

    const lightingTexture = await hdrLoader.loadAsync(environmentUrls.lightingHdrUrl);
    lightingTexture.mapping = THREE.EquirectangularReflectionMapping;

    const backgroundTexture = await hdrLoader.loadAsync(environmentUrls.backgroundHdrUrl);
    backgroundTexture.mapping = THREE.EquirectangularReflectionMapping;

    return { lightingTexture, backgroundTexture };
}


/**
 * @returns {DirectionalLightInstance}
 */
function createDirectionalLight() {
    return new THREE.DirectionalLight();

}

/**
 * @param {DirectionalLightInstance} directionalLight
 *
 * @returns {DirectionalLightHelperInstance}
 */
function createDirectionalLightHelper(directionalLight) {
    return new THREE.DirectionalLightHelper(directionalLight);

}

/**
 * @param {HTMLElement} container
 *
 * @returns {Promise<ThreeAssets>}
 */
export async function fabricate(container) {
    const scene = createScene();
    const renderer = await createRenderer(container);
    const gltfLoader = createLoader(renderer);
    const perspectiveCamera = createPerspectiveCamera();
    const orbitControls = createOrbitControls(perspectiveCamera, renderer);
    const {
        lightingTexture,
        backgroundTexture,
    } = await createTextures();
    const directionalLight = createDirectionalLight();
    const directionalLightHelper = createDirectionalLightHelper(directionalLight);

    return {
        scene,
        renderer,
        perspectiveCamera,
        gltfLoader,
        orbitControls,
        lightingTexture,
        backgroundTexture,
        directionalLight,
        directionalLightHelper,
    }
}
