/*
 * LANDGUARD-AI
 * Legacy state compatibility layer.
 * Uses LANDGUARD.APP as the single source of navigation state.
 */

window.LANDGUARD = window.LANDGUARD || {};

window.LANDGUARD_STATE = {

    get current() {
        return LANDGUARD.APP?.state || {};
    },

    get regionId() {
        return this.current.regionId || null;
    },

    get state() {
        return this.current.state || null;
    },

    get alertId() {
        return this.current.alertId || null;
    },

    get predictionId() {
        return this.current.predictionId || null;
    },

    setRegion(id) {
        return LANDGUARD.APP?.setRegion?.(id);
    },

    setAlert(id) {
        return LANDGUARD.APP?.setAlert?.(id);
    },

    setPrediction(id) {
        return LANDGUARD.APP?.setPrediction?.(id);
    },

    clear() {
        return LANDGUARD.APP?.clearSelection?.();
    },

    navigate(page, options = {}) {
        return LANDGUARD.APP?.navigate?.(
            page,
            options
        );
    }
};

console.log("LANDGUARD State compatibility layer initialized.");
