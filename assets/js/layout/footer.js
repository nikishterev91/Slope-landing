(function () {
    "use strict";

    const yearEl = document.getElementById('year');

    if (!yearEl) {
        console.error('Year element not found in footer');
    }

    yearEl.textContent = new Date().getFullYear().toString();
})();
