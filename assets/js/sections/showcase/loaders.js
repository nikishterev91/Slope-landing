import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/examples/jsm/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export async function createModelLoader(renderer) {
    const gltfLoader = new GLTFLoader();

    // Default Geometry Decoder
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/build/draco/');
    gltfLoader.setDRACOLoader(dracoLoader);

    // Texture/Normals Decoder
    const ktx2Loader = new KTX2Loader();
    ktx2Loader.setTranscoderPath('/build/basis/');
    ktx2Loader.detectSupport(renderer);

    gltfLoader.setKTX2Loader(ktx2Loader);

    // Geometry Decoder
    gltfLoader.setMeshoptDecoder(MeshoptDecoder);

    return gltfLoader;
}

