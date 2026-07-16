import * as THREE from 'three';
import { createScene } from './scene.js';
import { createRenderer } from './renderer.js';
import { createModelLoader } from './loaders.js'
import { createCamera } from './camera.js';
import { createControls } from './controls.js';
import { handleResize } from "./resize";
import { startAnimationLoop } from './animation.js';


export async function initViewer(container) {
    const scene = await createScene();
    const renderer =  await createRenderer(container);
    const loader = await createModelLoader(renderer);
    const camera = createCamera(container);
    const controls = createControls(camera, renderer);

    handleResize(container, camera, renderer);
    // mpabox-terrain-scaled3x-compressed.glb

    // loader.load('/models/mpabox-terrain-scaled3x-compressed.glb', (gltf) => {
    //     const background = gltf.scene;
    //
    //     // Scale it up so it is big enough to act as a room/backdrop
    //     // background.scale.set(50, 50, 50);
    //
    //     // Position it slightly backward or leave it at center
    //     background.position.set(0, 0, 0);
    //
    //     scene.add(background);
    // });

    loader.load(
        // '/models/OriginalOnlyCompression4kResolutionglb.glb',
        // '/models/InstantiatedAndCompressed4kResolution.glb',
        // '/models/onlyHousesGlb.glb',
        // '/models/terrainAndHousesCompressedInstansiatedCompressed4kResolution.glb',
        // '/models/4thrreyUnsuccesfull.glb',
        // '/models/very-large-terrain-7th-try.glb',
        // '/models/experiment-2-resolution1k-on-4x1k-remesh-center-of-the-world.glb',
        '/models/2k-radius-terrain-decimated-10k.glb',
        // '/models/JUSTATESTOFTHEGRASSHOUSES.glb',
        // '/models/two-house-compressed-possibly-1k-resolution-center-of-the-world-10-07-2026.glb',
        // '/models/python-terrain-custom-terrain-houses-compressed2.glb',
        (gltf) => {
            // const model = gltf.scene;
            //

            // const size = box.getSize(new THREE.Vector3());
            //
            // const maxDimensions = Math.max(size.x, size.y, size.z);
            //
            // camera.position.set(
            //     maxDimensions * 1.5,
            //     maxDimensions,
            //     maxDimensions * 2
            // );
            //
            // camera.lookAt(0, 0, 0);
            // controls.target.set(0, 0, 0);
            // controls.update();
            // model.position.sub(center);
            //
            // scene.add(model);
            //
            // window.threeJsViewerInitialized = true;

            const model = gltf.scene;
            model.scale.setScalar(0.05);

            const box = new THREE.Box3().setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());

            console.log(box.min);
            console.log(box.max);
            console.log(box.getSize(new THREE.Vector3()));
            console.log(box.getCenter(new THREE.Vector3()));

            const maxDimension = Math.max(size.x, size.y, size.z);

            const fov = camera.fov * (Math.PI / 180);
            const cameraDistance = Math.abs(maxDimension / 2 / Math.tan(fov / 2));

            camera.position.set(center.x, center.y, center.z);
            // Keep it at normal size
            // mainAsset.scale.set(1, 1, 1);

            // model.traverse((child) => {
            //     if (!child.isMesh) return;
            //
            //     const materials = Array.isArray(child.material)
            //         ? child.material
            //         : [child.material];
            //
            //     for (const material of materials) {
            //         // The texture is multiplied by this colour.
            //         // 1.0 = unchanged, 0.65 = moderately darker.
            //         material.color.setScalar(0.2);
            //
            //         material.roughness = 0.5;
            //         material.metalness = 0.0;
            //
            //         if (material.map) {
            //             material.map.colorSpace = THREE.SRGBColorSpace;
            //             material.map.anisotropy =
            //                 renderer.capabilities.getMaxAnisotropy();
            //         }
            //
            //         material.needsUpdate = true;
            //     }
            // });

            // model.position.sub(center);

            // Place it perfectly in the center of the screen
            model.position.set(0, 0, 0);

            model.castShadow = true;
            model.receiveShadow = true;

            camera.lookAt(center);
            controls.target.set(0, 0, 0);
            controls.update();
            scene.add(model);


// Position camera to look at the main asset
            camera.position.set(0, 0, 0);

            // if (typeof onSuccessCallback === 'function') {
            //     onSuccessCallback();
            // }

            startAnimationLoop({ scene, camera, renderer, controls, model } );
        },
        undefined,
        (error) => { console.error('Error rendering GLB inside showcase:', error); }
    )
}
