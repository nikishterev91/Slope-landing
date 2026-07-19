import { ViewerScene } from '../domain/ViewerScene.js';
import { ViewerRenderer } from '../domain/ViewerRenderer.js';
import { ViewerCamera } from '../domain/ViewerCamera.js';
import { ViewerControls } from '../domain/ViewerControls.js';
import { ViewerModelLoader } from '../domain/ViewerModelLoader.js';
import { Viewer } from '../application/Viewer.js';
import { ViewerModel } from "../domain/ViewerModel";
import { SwitchViewerMode } from '../application/service/mode/SwitchViewerMode.js';
import { createModeConfigurations } from '../application/configuration/createModeConfigurations.js';
import { ViewerEnvironment } from '../application/environment/ViewerEnvironment.js';
import { fabricate } from '../infrastructure/adapters/outbound/three/threeJsAssetFactory.js';
import { ModelRepository } from "../infrastructure/adapters/outbound/assets/ModelRepository.js";
import { BrowserViewport } from "../infrastructure/adapters/inbound/browser/BrowserViewport";
import { ThreeJsModelBoundsCalculator } from "../infrastructure/adapters/outbound/three/ThreeJsModelBoundsCalculator";
import { ViewerBrowserController } from "../infrastructure/adapters/inbound/browser/Controller/ViewerBrowserController";
import {RenderViewerLoop} from "../application/service/render/RenderViewerLoop";
import {RenderViewer} from "../application/service/render/RenderViewer";
import {BrowserAnimationScheduler} from "../infrastructure/adapters/inbound/browser/BrowserAnimationScheduler";
import {ResizeViewer} from "../application/service/resize/ResizeViewer";
import {ActivateViewerModel} from "../application/service/model/ActivateViewerModel";
import {ViewerModelRegistry} from "../application/service/model/ViewerModelRegistry";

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
    console.log('creating viewer',camera);
    const orbitControls = new ViewerControls(assets.orbitControls);
    const modelLoader = new ViewerModelLoader(assets.gltfLoader);

    const environment = new ViewerEnvironment(
        assets.lightingTexture,
        assets.backgroundTexture,
        assets.directionalLight,
        assets.directionalLightHelper
    );

    /**
     * Runtime configuration
     */
    const configurations = createModeConfigurations();

    /**
     * Application use cases
     */
    const switchViewerMode = new SwitchViewerMode(
        scene,
        camera,
        orbitControls,
        environment,
        configurations
    );

    const viewport = new BrowserViewport(container);

    const renderViewer = new RenderViewer(scene, renderer, camera, orbitControls);

    const animationScheduler = new BrowserAnimationScheduler();
    const renderViewerLoop = new RenderViewerLoop(animationScheduler, renderViewer);
    const resizeViewer = new ResizeViewer(camera, renderer);

    const modelRepository = new ModelRepository();
    const modelRegistry = new ViewerModelRegistry(modelLoader, modelRepository, createViewerModel);
    const activateViewerModel = new ActivateViewerModel(modelRegistry, scene, camera, orbitControls, viewport);

    /**
     * Application facade
     */
    const viewer =  new Viewer(
        switchViewerMode,
        renderViewerLoop,
        resizeViewer,
        activateViewerModel
    );

    return new ViewerBrowserController(viewport, viewer, container)
}
