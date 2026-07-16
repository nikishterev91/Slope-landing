import { ViewerScene } from '../domain/ViewerScene.js';
import { ViewerRenderer } from '../domain/ViewerRenderer.js';
import { ViewerCamera } from '../domain/ViewerCamera.js';
import { ViewerControls } from '../domain/ViewerControls.js';
import { ViewerModelLoader } from '../domain/ViewerModelLoader.js';
import { Viewer } from '../application/Viewer.js';
import { SwitchViewerMode } from '../application/useCases/SwitchViewerMode.js';
import { createModeConfigurations } from '../application/configuration/createModeConfigurations.js';
import { ViewerEnvironment } from '../application/environment/ViewerEnvironment.js';
import { fabricate } from '../infrastructure/adapters/outbound/three/threeJsFactory.js';
import { ModelRepository } from "../infrastructure/adapters/outbound/assets/ModelRepository.js";
import { BrowserViewport } from "../infrastructure/adapters/inbound/browser/BrowserViewport";


/**
 * @param {HTMLElement} container
 *
 * @returns {Promise<Viewer>}
 */
export async function createViewer(container) {
    const assets =  await fabricate(container);
    const assetProvider = new ModelRepository();

    /**
     * Core objects
     */
    const scene = new ViewerScene(assets.scene);
    const renderer = new ViewerRenderer(assets.renderer);
    const camera = new ViewerCamera(assets.perspectiveCamera);
    const orbitControls = new ViewerControls(assets.orbitControls);
    const modelLoader = new ViewerModelLoader(assets.gltfLoader);

    const environment = new ViewerEnvironment(
        assets.lightingTexture,
        assets.backgroundTexture,
        assets.directionalLight,
        assets.directionalLightHelper,
    );

    /**
     * Runtime configuration
     */
    const configurations = createModeConfigurations();

    /**
     * Application use cases
     */
    const switchViewerMode = new SwitchViewerMode(configurations);

    const viewport = new BrowserViewport(container);
    /**
     * Application facade
     */
    return new Viewer(
        scene,
        renderer,
        camera,
        orbitControls,
        modelLoader,
        environment,
        switchViewerMode,
        viewport,
        assetProvider
    );
}
