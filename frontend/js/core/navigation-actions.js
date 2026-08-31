/*
 * LANDGUARD-AI
 * Cross-page navigation helpers
 */

window.LANDGUARD = window.LANDGUARD || {};

LANDGUARD.NAV = {

    region(regionId, page = "regional-intelligence.html") {

        LANDGUARD.APP.navigate(
            page,
            {
                region: regionId
            }
        );

    },


    prediction(regionId) {

        LANDGUARD.APP.navigate(
            "predictions.html",
            {
                region: regionId
            }
        );

    },


    environment(regionId) {

        LANDGUARD.APP.navigate(
            "environment.html",
            {
                region: regionId
            }
        );

    },


    alert(regionId, alertId) {

        LANDGUARD.APP.navigate(
            "alerts.html",
            {
                region: regionId,
                alert: alertId
            }
        );

    },


    warning(regionId, alertId) {

        LANDGUARD.APP.navigate(
            "early-warning.html",
            {
                region: regionId,
                alert: alertId
            }
        );

    },


    analytics(regionId) {

        LANDGUARD.APP.navigate(
            "analytics.html",
            {
                region: regionId
            }
        );

    },


    historical(regionId) {

        LANDGUARD.APP.navigate(
            "historical.html",
            {
                region: regionId
            }
        );

    }

};
