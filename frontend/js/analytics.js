/*
 * LANDGUARD-AI
 * Analytics — Live Backend Integration
 */

document.addEventListener("DOMContentLoaded", async () => {

    console.log("LANDGUARD: Loading live analytics...");

    if (!window.LANDGUARD?.API?.analytics) {
        console.error("LANDGUARD API analytics endpoint unavailable.");
        return;
    }

    try {

        const response = await LANDGUARD.API.analytics();
        const data = response?.data || {};

        console.log("LANDGUARD: Analytics received:", data);

        /*
         * Map backend analytics to explicit elements.
         */

        setValue("[data-analytics='regions_monitored']", data.regions_monitored);
        setValue("[data-analytics='high_risk_regions']", data.high_risk_regions);
        setValue("[data-analytics='active_predictions']", data.active_predictions);
        setValue("[data-analytics='active_alerts']", data.active_alerts);
        setValue("[data-analytics='average_risk']", data.average_risk);
        setValue("[data-analytics='system_status']", data.system_status);

        /*
         * Also support common existing class names.
         */

        setValue(".regions-monitored", data.regions_monitored);
        setValue(".high-risk-regions", data.high_risk_regions);
        setValue(".active-predictions", data.active_predictions);
        setValue(".active-alerts", data.active_alerts);
        setValue(".average-risk", data.average_risk);

        /*
         * Update elements with IDs when present.
         */

        setValue("#regions-monitored", data.regions_monitored);
        setValue("#high-risk-regions", data.high_risk_regions);
        setValue("#active-predictions", data.active_predictions);
        setValue("#active-alerts", data.active_alerts);
        setValue("#average-risk", data.average_risk);
        setValue("#system-status", data.system_status);

        /*
         * Backend connection indicator.
         */

        document
            .querySelectorAll(
                "[data-backend-status], .backend-status"
            )
            .forEach(element => {

                element.textContent = "ONLINE";
                element.dataset.status = "online";

            });

        document.documentElement.dataset.analyticsStatus = "online";

    } catch (error) {

        console.error(
            "LANDGUARD: Analytics backend connection failed:",
            error
        );

        document
            .querySelectorAll(
                "[data-backend-status], .backend-status"
            )
            .forEach(element => {

                element.textContent = "OFFLINE";
                element.dataset.status = "offline";

            });

        document.documentElement.dataset.analyticsStatus = "offline";
    }

});


function setValue(selector, value) {

    if (
        value === undefined ||
        value === null
    ) {
        return;
    }

    document
        .querySelectorAll(selector)
        .forEach(element => {

            element.textContent = value;

        });

}
