export class ViewerModeConfigurator {
    /** @type {Map<ViewerModeType, ViewerModeConfiguration>} */
    #configurations;

    /** @type {ViewerEnvironment} */
    #environment;

    /**
     * @param {Map<ViewerModeType, ViewerModeConfiguration>} configurations
     * @param {ViewerEnvironment} environment
     */
    constructor(
        configurations,
        environment,
    ) {
        this.#configurations = configurations;
        this.#environment = environment;
    }

    /**
     * @param {ViewerModeType} mode
     *
     * @returns {{
     *     modeConfiguration: ViewerModeConfiguration,
     *     environment: ViewerEnvironment
     * }}
     */
    getModeConfiguration(mode) {
        const modeConfig = this.#configurations.get(mode);
        if (!modeConfig) {
            throw new Error(`Unsupported viewer mode: ${mode}`);
        }

        this.#environment.configure(modeConfig.scene);

        return {
            modeConfiguration: modeConfig,
            environment: this.#environment
        };
    }
}
