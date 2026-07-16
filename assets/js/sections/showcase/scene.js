import * as THREE from 'three';
// import { createEnvironment } from "./application/environment/ViewerEnvironment";


export async function createScene() {
    return new THREE.Scene();

    // const environment = await createEnvironment();
    //
    // scene.environment = environment.lightingTexture;
    // scene.environmentIntensity = environment.environmentIntensity;
    // scene.background = environment.backgroundTexture;
    //
    // scene.add(
    //     /** @type {import('three').Object3D} */    environment.sun
    // );
    // scene.add(
    //     /** @type {import('three').Object3D} */   environment.sunHelper
    // );
    //
    // return { scene, environment };
}

