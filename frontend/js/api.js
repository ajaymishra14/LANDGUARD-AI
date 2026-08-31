/*
 * LANDGUARD-AI
 * Legacy API compatibility layer
 * Delegates to the unified core API.
 */

window.LANDGUARD = window.LANDGUARD || {};

window.LANDGUARD_API = window.LANDGUARD.API || {

    async request(endpoint, options = {}) {
        if (LANDGUARD.API?.request) {
            return LANDGUARD.API.request(endpoint, options);
        }

        throw new Error("LANDGUARD core API is not loaded.");
    },

    async health() {
        return this.request("/health");
    },

    async regions() {
        return this.request("/regions");
    },

    async predictions() {
        return this.request("/predictions");
    },

    async alerts() {
        return this.request("/alerts");
    },

    async analytics() {
        return this.request("/analytics");
    }
};

console.log("LANDGUARD API compatibility layer initialized.");
