(function () {
    "use strict";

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

    const form = document.getElementById('inquiryForm');
    const success = document.getElementById('formSuccess');

    if (!form) {
        console.error('Inquiry sections element not found');
        return;
    }

    const validators = {
        name: (v) => (v.trim().length >= 2
                ? ""
                : i18n.validation.fullName
        ),
        email: (v) =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
                ? ""
                : i18n.validation.email,
        phone: (v) =>
            /^[+()\d\s\-]{7,}$/.test(v.trim())
                ? ""
                : i18n.validation.phone,
        project: (v) => (v
                ? ""
                : i18n.validation.project
        ),
        message: (v) =>
            v.trim().length >= 10
                ? ""
                : i18n.validation.message,
    };

    const setFieldState = (input, msg) => {
        const field = input.closest('.field');

        if (!field) {
            return true;
        }

        const error = field.querySelector('.field__error');
        field.classList.toggle('is-invalid', Boolean(msg));

        if (error) {
            error.textContent = msg;
        }

        return !msg;
    };

    const validateField = (input) => {
        const fn = validators[input.name];

        if (!fn) {
            return true;
        }

        return setFieldState(input, fn(input.value));
    };

    form.querySelectorAll('input, select, textarea').forEach((input) => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            const field = input.closest('.field');
            if (field && field.classList.contains('is-invalid')) {
                validateField(input);
            }
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (success) {
            success.hidden = true;
        }

        let valid = true;
        let firstInvalid =  null;

        form.querySelectorAll('input, select, textarea').forEach((input) => {
            const ok = validateField(input);
            if (!ok &&!firstInvalid) {
                firstInvalid = input;
            }

            valid = valid && ok;
        });

        if (!valid) {
            if (firstInvalid) {
                firstInvalid.focus();
            }

            return;
        }

        if (!success) {
            return;
        }

        success.hidden = true;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
        form.reset();
    });
})();
