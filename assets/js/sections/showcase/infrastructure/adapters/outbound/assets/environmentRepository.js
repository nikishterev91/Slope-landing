import lightingHdrUrl from "../../../../../../../hdri/env_2k.hdr";
import backgroundHdrUrl from "../../../../../../../hdri/kloofendal_43d_clear_puresky_1k.hdr";

/**
 * @returns {{
 *     lightingHdrUrl: string,
 *     backgroundHdrUrl: string
 * }}
 */
export function getEnvironmentUrls() {
    return {
        lightingHdrUrl:
        /** @type {string} */ (lightingHdrUrl),

        backgroundHdrUrl:
        /** @type {string} */ (backgroundHdrUrl),
    };
}
