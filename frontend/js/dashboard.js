/*
 * LANDGUARD-AI
 * Dashboard — Live Backend Integration
 */

document.addEventListener("DOMContentLoaded", async () => {

    console.log("LANDGUARD: Loading live dashboard data...");

    if (!window.LANDGUARD?.API) {
        console.error("LANDGUARD API layer not loaded.");
        return;
    }

    try {

        const [analyticsResponse, regionsResponse, predictionsResponse, alertsResponse] =
            await Promise.all([
                LANDGUARD.API.analytics(),
                LANDGUARD.API.regions(),
                LANDGUARD.API.predictions(),
                LANDGUARD.API.alerts()
            ]);

        const analytics = analyticsResponse?.data || {};
        const regions = regionsResponse?.data || [];
        const predictions = predictionsResponse?.data || [];
        const alerts = alertsResponse?.data || [];

        console.log("LANDGUARD: Backend dashboard data received", {
            analytics,
            regions,
            predictions,
            alerts
        });

        /*
         * Update dashboard values intelligently.
         * Existing HTML is preserved.
         */

        updateText([
            ["regions_monitored", analytics.regions_monitored],
            ["high_risk_regions", analytics.high_risk_regions],
            ["active_predictions", analytics.active_predictions],
            ["active_alerts", analytics.active_alerts],
            ["average_risk", analytics.average_risk]
        ]);

        /*
         * Generic metric-card detection.
         */

        const metricValues = document.querySelectorAll(
            ".metric-value, .stat-value, .dashboard-metric-value"
        );

        const values = [
            analytics.regions_monitored,
            analytics.high_risk_regions,
            analytics.active_predictions,
            analytics.active_alerts
        ];

        metricValues.forEach((element, index) => {
            if (
                values[index] !== undefined &&
                element.dataset.backend !== "false"
            ) {
                element.textContent = values[index];
            }
        });

        /*
         * System status
         */

        document.querySelectorAll(
            ".system-status-value, .system-status-text, [data-system-status]"
        ).forEach(element => {
            element.textContent =
                analytics.system_status || "OPERATIONAL";
        });

        /*
         * Render live regions where a dashboard region container exists.
         */

        const regionContainer =
            document.querySelector("[data-dashboard-regions]") ||
            document.querySelector(".regional-factors") ||
            document.querySelector(".dashboard-regions");

        if (regionContainer && regions.length) {
            renderRegions(regionContainer, regions);
        }

        /*
         * Render live predictions where supported.
         */

        const predictionContainer =
            document.querySelector("[data-dashboard-predictions]") ||
            document.querySelector(".dashboard-predictions");

        if (predictionContainer && predictions.length) {
            renderPredictions(predictionContainer, predictions);
        }

        /*
         * Render live alerts where supported.
         */

        const alertContainer =
            document.querySelector("[data-dashboard-alerts]") ||
            document.querySelector(".dashboard-alerts");

        if (alertContainer && alerts.length) {
            renderAlerts(alertContainer, alerts);
        }

        document.documentElement.dataset.backendStatus = "online";

        console.log("LANDGUARD: Dashboard connected to backend.");

    } catch (error) {

        console.error(
            "LANDGUARD: Dashboard backend connection failed:",
            error
        );

        document.documentElement.dataset.backendStatus = "offline";

    }

});


function updateText(items) {

    items.forEach(([key, value]) => {

        if (value === undefined || value === null) return;

        const selectors = [
            `[data-api="${key}"]`,
            `[data-backend="${key}"]`,
            `#${key}`
        ];

        selectors.forEach(selector => {

            document.querySelectorAll(selector).forEach(element => {
                element.textContent = value;
            });

        });

    });

}


function renderRegions(container, regions) {

    /*
     * Do not destroy complex existing dashboard markup.
     * Only populate containers explicitly designed for backend data.
     */

    if (
        container.hasAttribute("data-dashboard-regions")
    ) {

        container.innerHTML = regions.map(region => `
            <div class="dashboard-region-row">

                <div>
                    <strong>${escapeHTML(region.name)}</strong>
                    <span>${escapeHTML(region.state)}</span>
                </div>

                <div>
                    <strong>${region.risk}%</strong>
                    <span>${escapeHTML(region.risk_level)}</span>
                </div>

            </div>
        `).join("");

    }

}


function renderPredictions(container, predictions) {

    if (
        container.hasAttribute("data-dashboard-predictions")
    ) {

        container.innerHTML = predictions.map(prediction => `
            <div class="dashboard-prediction-row">

                <strong>
                    ${escapeHTML(prediction.region)}
                </strong>

                <span>
                    ${prediction.probability}% probability
                </span>

                <span>
                    ${prediction.confidence}% confidence
                </span>

            </div>
        `).join("");

    }

}


function renderAlerts(container, alerts) {

    if (
        container.hasAttribute("data-dashboard-alerts")
    ) {

        container.innerHTML = alerts.map(alert => `
            <div class="dashboard-alert-row">

                <strong>
                    ${escapeHTML(alert.severity)}
                </strong>

                <span>
                    ${escapeHTML(alert.region)}
                </span>

                <p>
                    ${escapeHTML(alert.message)}
                </p>

            </div>
        `).join("");

    }

}


function escapeHTML(value) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}
