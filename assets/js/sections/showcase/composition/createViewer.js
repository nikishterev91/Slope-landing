import { ViewerScene } from '../domain/model/ViewerScene.js';
import { ViewerRenderer } from '../domain/model/ViewerRenderer.js';
import { ViewerCamera } from '../domain/model/ViewerCamera.js';
import { ViewerControls } from '../domain/model/ViewerControls.js';
import { ViewerModelLoader } from '../domain/model/ViewerModelLoader.js';
import { Viewer } from '../application/Viewer.js';
import { ViewerModel } from "../domain/model/ViewerModel";
import { ViewerModeConfigurator } from '../application/service/ViewerModeConfigurator.js';
import { createModeConfigurations } from '../application/configuration/createModeConfigurations.js';
import { ViewerEnvironment } from '../application/environment/ViewerEnvironment.js';
import { fabricate } from '../infrastructure/adapters/outbound/three/threeJsAssetFactory.js';
import { ModelRepository } from "../infrastructure/adapters/outbound/assets/ModelRepository.js";
import { BrowserViewport } from "../infrastructure/adapters/inbound/browser/BrowserViewport";
import { ThreeJsModelBoundsCalculator } from "../infrastructure/adapters/outbound/three/ThreeJsModelBoundsCalculator";
import { ViewerBrowserController } from "../infrastructure/adapters/inbound/browser/Controller/ViewerBrowserController";
import { RenderViewerLoop } from "../application/service/RenderViewerLoop";
import { BrowserAnimationScheduler } from "../infrastructure/adapters/inbound/browser/BrowserAnimationScheduler";
import { ViewerModelRegistry } from "../application/service/ViewerModelRegistry";
import {EcosystemGateway3D} from "../domain/service/EcosystemGateway3D";

/**
 * @param {HTMLElement} container
 *
 * @returns {Promise<ViewerBrowserController>}
 */
export async function createViewerController(container) {
    const assets =  await fabricate(container);
    const modelBoundsCalculator = new ThreeJsModelBoundsCalculator();

    /**
     * @type {CreateViewerModel}
     */
    const createViewerModel = (modelInstance) => {
        return new ViewerModel(modelInstance, modelBoundsCalculator)
    }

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
        assets.directionalLightHelper
    );

    const gateway = new EcosystemGateway3D(
        scene,
        camera,
        renderer,
        orbitControls,
        modelLoader,
        createViewerModel
    );

    /**
     * Runtime configuration
     */
    const configurations = createModeConfigurations();

    /**
     * Application use cases
     */
    const modeConfigurator = new ViewerModeConfigurator(configurations, environment);

    const animationScheduler = new BrowserAnimationScheduler();
    const renderViewerLoop = new RenderViewerLoop(gateway, animationScheduler);

    const modelRepository = new ModelRepository();
    const modelRegistry = new ViewerModelRegistry(modelRepository);

    const viewport = new BrowserViewport(container);

    /**
     * Application facade
     */
    const viewer =  new Viewer(
        gateway,
        modeConfigurator,
        renderViewerLoop,
        modelRegistry,
        viewport,
    );

    return new ViewerBrowserController(viewer, container)
}
