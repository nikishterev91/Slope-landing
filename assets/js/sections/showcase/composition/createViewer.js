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
import { ViewerDisplay } from "../domain/service/ViewerDisplay";
import { ViewerFrameRenderer } from "../domain/service/ViewerFrameRenderer";
import { ViewerModelRuntime } from "../domain/service/ViewerModelRuntime";
import { ViewerPerformanceMonitor } from "../infrastructure/adapters/inbound/browser/PerformanceMonitor";

/**
 * @param {HTMLElement} container
 *
 * @returns {Promise<ViewerBrowserController>}
 */
export async function createViewerController(container) {
    const assets =  await fabricate(container);

    // Infrastructure
    const viewport = new BrowserViewport(container);
    const animationScheduler = new BrowserAnimationScheduler();
    const modelRepository = new ModelRepository();
    const modelBoundsCalculator = new ThreeJsModelBoundsCalculator();

    // Domain wrappers
    const scene = new ViewerScene(assets.scene);
    const renderer = new ViewerRenderer(assets.renderer);
    const camera = new ViewerCamera(assets.perspectiveCamera);
    const orbitControls = new ViewerControls(assets.orbitControls);
    const modelLoader = new ViewerModelLoader(assets.gltfLoader);

    const performanceMonitor = new ViewerPerformanceMonitor(assets.renderer, container);


    /** @type {CreateViewerModel} */
    const createViewerModel = (modelInstance) => {
        return new ViewerModel(modelInstance, modelBoundsCalculator)
    }

    // Domain service
    const frameRenderer = new ViewerFrameRenderer(
        scene,
        camera,
        renderer,
        orbitControls,
    );

    const display = new ViewerDisplay(
        scene,
        camera,
        renderer,
        orbitControls
    );

    const modelRuntime = new ViewerModelRuntime(
        scene,
        modelLoader,
        createViewerModel
    );

    //Runtime configuration
    const configurations = createModeConfigurations();

    //Application services
    const environment = new ViewerEnvironment(
        assets.lightingTexture,
        assets.backgroundTexture,
        assets.directionalLight,
        assets.directionalLightHelper
    );

    const modeConfigurator = new ViewerModeConfigurator(configurations, environment);
    const renderViewerLoop = new RenderViewerLoop(frameRenderer, animationScheduler, performanceMonitor);
    const modelRegistry = new ViewerModelRegistry(modelRepository);

    //Application facade
    const viewer =  new Viewer(
        display,
        modelRuntime,
        modeConfigurator,
        renderViewerLoop,
        modelRegistry,
    );

    // Inbound adapter
    return new ViewerBrowserController(viewer, viewport, container);
}
