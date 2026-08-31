/*
 * LANDGUARD-AI
 * Legacy data compatibility layer.
 */

window.LANDGUARD = window.LANDGUARD || {};

window.LANDGUARD_DATA = {

    get regions() {
        return LANDGUARD.getRegions?.() || [];
    },

    get alerts() {
        return LANDGUARD.state?.alerts || [];
    },

    get predictions() {
        return LANDGUARD.state?.predictions || [];
    },

    get history() {
        return LANDGUARD.state?.history || [];
    },

    get statistics() {
        return LANDGUARD.getStatistics?.() || {};
    },

    getRegion(id) {
        return LANDGUARD.getRegion?.(id) || null;
    },

    refresh() {
        return LANDGUARD.refresh?.() || LANDGUARD.state;
    }
};

console.log("LANDGUARD Data compatibility layer initialized.");
