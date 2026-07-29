import { ViewerMode } from "./ViewerMode";


/**
 * @returns {Map<ViewerModeType, ViewerModeConfiguration>}
 */
export function createModeConfigurations() {
    return new Map([
        [
            ViewerMode.REALISTIC,
            {
                scene: {
                    environmentIntensity: 0.7,
                    sun: {
                        intensity: 20,
                        visible: true,
                        position: {
                            x: 100,
                            y: 150,
                            z: 50
                        },
                        shadows: {
                            castShadow: true,
                            mapSize: {
                                x: 2048,
                                y: 2048
                            }
                        },
                        cameraShadows: {
                            near: 1,
                            far: 500,
                            left: -150,
                            right: 150,
                            top: 150,
                            bottom: -150,

                        },
                        target: {
                            position: {
                                x: 0,
                                y: 0,
                                z: 0
                            }
                        }
                    },
                    sunHelper: {
                        size: 5
                    }
                },
                renderer: {
                    shadows: {
                        enabled: true,
                    }
                },
                camera: {
                    fov: 45,
                    near: 1,
                    far: 500,
                    position: {
                        x: 0,
                        y: 0,
                        z: 0
                    }
                },
                controls: {
                    enableDamping: true,
                    dampingFactor: 0.5,
                    enablePan: false,
                    enableZoom: true,
                    enableRotate: true,
                    minDistance: 0.5,
                    maxDistance: 80,
                    target: {
                        x: 0,
                        y: 0,
                        z: 0
                    }
                },
                model: {
                    enableShadows: true,
                    position: {
                        x: 0,
                        y: 0,
                        z: 0
                    },
                    scale: 0.05
                }
            }
        ],
        [
            ViewerMode.WIREFRAME,
            {
                scene: {
                    environment: null,
                    background: null,
                    environmentIntensity: 0,
                    objects: [
                        {
                            // object: environment.sun,
                            visible: false
                        }
                    ]
                },
                renderer: {
                    shadows: {
                        enabled: false,
                    }
                }
            }
        ],
    ]);
}


