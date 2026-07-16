(async function () {
    /**
     * @typedef {Object} I18n
     * @property {Object} validation
     * @property {string} validation.fullName
     * @property {string} validation.email
     * @property {string} validation.phone
     * @property {string} validation.project
     * @property {string} validation.message
     *
     * @property {Object} showcase
     * @property {string} showcase.loading
     * @property {string} showcase.ready
     */

    /** @type {I18n} */
    const i18n = window.i18n;

    const launch3d = document.getElementById('launch3d');
    const stage = document.getElementById('showcaseStage');
    const container = document.getElementById('threeJsContainer');
    const showcaseImage = document.querySelector('.showcase__bg');
    const showcaseBadge = document.querySelector('.showcase__badge');
    const showcaseUI = document.querySelector('.showcase__ui');

    if (!launch3d || !stage || !showcaseBadge || !showcaseUI) {
        console.error('Required 3D showcase elements were not found.');

        return;
    }

    if ('function' !== typeof window.initThreeJsShowcase) {
        console.error('Three.js showcase initializer was not found.');

        return;
    }

    /** @type {ViewerModeType} */
    const initialMode = 'realistic';
    const viewerPromise = (
        async () => {
            const viewer = await window.initThreeJsShowcase(container);
            await viewer.initialize(initialMode);

            return viewer;
        }
    )();


    // viewerPromise
    //     .then(() => {
    //         launch3d.innerHTML = i18n.showcase.ready;
    //         launch3d.disabled = false;
    //     }).catch((error) => {
    //         console.error('Failed to preload the Three.js showcase:', error);
    //         launch3d.disabled = false;
    //         launch3d.textContent = 'Try again';
    //     });

    launch3d.addEventListener('click', async () => {
        launch3d.disabled = true;
        launch3d.innerHTML = ` <span class="showcase__btn-dot"></span>${i18n.showcase.loading}`;

        try {
            launch3d.innerHTML = `<span class="showcase__btn-dot"></span>${i18n.showcase.loading}`;
            const viewer = await viewerPromise;
            // viewer.debug();
            console.log('Viewer ready:', viewer);

            launch3d.innerHTML = i18n.showcase.ready;

            stage.classList.add('is-loaded');

            requestAnimationFrame(() => {
                container.style.opacity = '1';
                container.style.pointerEvents = 'auto';

                showcaseImage.classList.add('fade-element');
                showcaseBadge.classList.add('fade-element');
                showcaseUI.classList.add('fade-element');

            });
        } catch (error) {
            console.error('Unable to display the Three.js showcase:', error);

            launch3d.disabled = false;
        }
    });
})();
