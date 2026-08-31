/*
 * LANDGUARD-AI
 * Missing Page Controller
 *
 * Powers:
 * Locations
 * Weather
 * Terrain
 * Infrastructure
 * AI Insights
 * Reports
 * Settings
 * Data Sources
 */

window.LANDGUARD = window.LANDGUARD || {};

(function () {

    "use strict";

    const APP = LANDGUARD.APP;

    const state = LANDGUARD.state || {};

    function regions() {
        return typeof LANDGUARD.getRegions === "function"
            ? LANDGUARD.getRegions()
            : [];
    }

    function selectedRegion() {
        return APP && typeof APP.getRegion === "function"
            ? APP.getRegion()
            : null;
    }

    function escapeHTML(value) {

        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }

    function riskClass(value) {

        const text = String(value || "").toLowerCase();

        if (text.includes("critical")) return "critical";
        if (text.includes("high")) return "high";
        if (text.includes("medium")) return "medium";
        if (text.includes("low")) return "low";

        return "medium";
    }

    function go(page, regionId) {

        if (!APP) return;

        APP.navigate(
            page,
            regionId
                ? { region: regionId }
                : {}
        );

    }

    function renderRegionCards() {

        const container =
            document.querySelector("[data-region-list]");

        if (!container) return;

        const data = regions();

        if (!data.length) {

            container.innerHTML =
                '<div class="empty-state">No regional intelligence available.</div>';

            return;

        }

        container.innerHTML = data.map(region => {

            const risk =
                region.risk ??
                region.riskLevel ??
                "Unknown";

            return `
                <article class="lg-region-card">

                    <div class="lg-card-top">

                        <div>
                            <span class="lg-eyebrow">
                                ${escapeHTML(region.state || "Northeast India")}
                            </span>

                            <h3>
                                ${escapeHTML(region.name || region.id)}
                            </h3>
                        </div>

                        <span class="lg-risk ${riskClass(risk)}">
                            ${escapeHTML(risk)}
                        </span>

                    </div>

                    <div class="lg-metrics">

                        <div>
                            <span>Rainfall</span>
                            <strong>
                                ${escapeHTML(region.rainfall ?? "—")}
                            </strong>
                        </div>

                        <div>
                            <span>Soil Moisture</span>
                            <strong>
                                ${escapeHTML(region.soilMoisture ?? "—")}
                            </strong>
                        </div>

                        <div>
                            <span>Slope</span>
                            <strong>
                                ${escapeHTML(region.slope ?? "—")}
                            </strong>
                        </div>

                    </div>

                    <div class="lg-actions">

                        <button
                            class="lg-button"
                            data-action="regional"
                            data-region="${escapeHTML(region.id)}">
                            Regional Intelligence
                        </button>

                        <button
                            class="lg-button secondary"
                            data-action="prediction"
                            data-region="${escapeHTML(region.id)}">
                            Prediction
                        </button>

                    </div>

                </article>
            `;

        }).join("");

    }

    function renderSelectedRegion() {

        const region = selectedRegion();

        document
            .querySelectorAll("[data-selected-region]")
            .forEach(element => {

                element.textContent =
                    region
                        ? region.name || region.id
                        : "All Regions";

            });

        document
            .querySelectorAll("[data-selected-state]")
            .forEach(element => {

                element.textContent =
                    region
                        ? region.state || "Northeast India"
                        : "Northeast India";

            });

        if (!region) return;

        document
            .querySelectorAll("[data-selected-risk]")
            .forEach(element => {

                element.textContent =
                    region.risk ??
                    region.riskLevel ??
                    "Unknown";

            });

        document
            .querySelectorAll("[data-selected-rainfall]")
            .forEach(element => {

                element.textContent =
                    region.rainfall ?? "—";

            });

        document
            .querySelectorAll("[data-selected-soil]")
            .forEach(element => {

                element.textContent =
                    region.soilMoisture ?? "—";

            });

        document
            .querySelectorAll("[data-selected-slope]")
            .forEach(element => {

                element.textContent =
                    region.slope ?? "—";

            });

    }

    function renderWeather() {

        const region = selectedRegion();

        const title =
            document.querySelector("[data-weather-region]");

        if (title) {

            title.textContent =
                region
                    ? `${region.name} — ${region.state}`
                    : "Northeast India";

        }

        const rainfall =
            document.querySelector("[data-weather-rainfall]");

        if (rainfall) {

            rainfall.textContent =
                region?.rainfall ?? "Live feed pending";

        }

    }

    function renderTerrain() {

        const region = selectedRegion();

        const fields = {
            slope: region?.slope ?? "—",
            soil: region?.soilMoisture ?? "—"
        };

        Object.entries(fields).forEach(
            ([key, value]) => {

                const element =
                    document.querySelector(
                        `[data-terrain-${key}]`
                    );

                if (element)
                    element.textContent = value;

            }
        );

    }

    function renderInfrastructure() {

        const region = selectedRegion();

        const element =
            document.querySelector(
                "[data-infrastructure-region]"
            );

        if (element) {

            element.textContent =
                region
                    ? `${region.name} — ${region.state}`
                    : "All monitored regions";

        }

    }

    function renderAIInsights() {

        const region = selectedRegion();

        const container =
            document.querySelector(
                "[data-ai-insights]"
            );

        if (!container) return;

        if (!region) {

            container.innerHTML = `
                <div class="lg-insight">
                    <strong>Regional context required</strong>
                    <p>
                        Select a monitored region to generate
                        contextual landslide intelligence.
                    </p>
                </div>
            `;

            return;

        }

        let analysis = null;

        try {

            if (
                LANDGUARD.Intelligence &&
                typeof LANDGUARD.Intelligence.analyze === "function"
            ) {

                analysis =
                    LANDGUARD.Intelligence.analyze(region);

            }

        } catch (error) {

            console.warn(
                "AI intelligence analysis unavailable:",
                error
            );

        }

        const risk =
            region.risk ??
            region.riskLevel ??
            "Unknown";

        container.innerHTML = `

            <div class="lg-insight">

                <span class="lg-eyebrow">
                    REGIONAL ASSESSMENT
                </span>

                <h3>
                    ${escapeHTML(region.name || region.id)}
                </h3>

                <p>
                    Current regional conditions indicate a
                    <strong>${escapeHTML(risk)}</strong>
                    landslide-risk classification.
                </p>

            </div>

            <div class="lg-insight-grid">

                <div class="lg-insight">
                    <span>Rainfall</span>
                    <strong>
                        ${escapeHTML(region.rainfall ?? "—")}
                    </strong>
                </div>

                <div class="lg-insight">
                    <span>Soil Moisture</span>
                    <strong>
                        ${escapeHTML(region.soilMoisture ?? "—")}
                    </strong>
                </div>

                <div class="lg-insight">
                    <span>Slope</span>
                    <strong>
                        ${escapeHTML(region.slope ?? "—")}
                    </strong>
                </div>

                <div class="lg-insight">
                    <span>Engine</span>
                    <strong>
                        ${analysis ? "Active" : "Ready"}
                    </strong>
                </div>

            </div>
        `;

    }

    function bindActions() {

        document.addEventListener(
            "click",
            event => {

                const button =
                    event.target.closest(
                        "[data-action]"
                    );

                if (!button) return;

                const action =
                    button.dataset.action;

                const region =
                    button.dataset.region ||
                    APP?.state?.regionId;

                switch (action) {

                    case "regional":
                        go(
                            "regional-intelligence.html",
                            region
                        );
                        break;

                    case "prediction":
                        go(
                            "predictions.html",
                            region
                        );
                        break;

                    case "environment":
                        go(
                            "environment.html",
                            region
                        );
                        break;

                    case "terrain":
                        go(
                            "terrain.html",
                            region
                        );
                        break;

                    case "infrastructure":
                        go(
                            "infrastructure.html",
                            region
                        );
                        break;

                    case "analytics":
                        go(
                            "analytics.html",
                            region
                        );
                        break;

                    case "warning":
                        go(
                            "early-warning.html",
                            region
                        );
                        break;

                    case "reports":
                        go(
                            "reports.html",
                            region
                        );
                        break;

                }

            }
        );

    }

    function initialize() {

        renderSelectedRegion();
        renderRegionCards();
        renderWeather();
        renderTerrain();
        renderInfrastructure();
        renderAIInsights();

        bindActions();

    }

    window.LANDGUARD.MissingPages = {
        init: initialize,
        render: initialize
    };

    document.addEventListener(
        "DOMContentLoaded",
        initialize
    );

})();

cat > js/core/missing-pages.js <<'EOF'
/*
 * LANDGUARD-AI
 * Missing Page Controller
 *
 * Powers:
 * Locations
 * Weather
 * Terrain
 * Infrastructure
 * AI Insights
 * Reports
 * Settings
 * Data Sources
 */

window.LANDGUARD = window.LANDGUARD || {};

(function () {

    "use strict";

    const APP = LANDGUARD.APP;

    const state = LANDGUARD.state || {};

    function regions() {
        return typeof LANDGUARD.getRegions === "function"
            ? LANDGUARD.getRegions()
            : [];
    }

    function selectedRegion() {
        return APP && typeof APP.getRegion === "function"
            ? APP.getRegion()
            : null;
    }

    function escapeHTML(value) {

        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }

    function riskClass(value) {

        const text = String(value || "").toLowerCase();

        if (text.includes("critical")) return "critical";
        if (text.includes("high")) return "high";
        if (text.includes("medium")) return "medium";
        if (text.includes("low")) return "low";

        return "medium";
    }

    function go(page, regionId) {

        if (!APP) return;

        APP.navigate(
            page,
            regionId
                ? { region: regionId }
                : {}
        );

    }

    function renderRegionCards() {

        const container =
            document.querySelector("[data-region-list]");

        if (!container) return;

        const data = regions();

        if (!data.length) {

            container.innerHTML =
                '<div class="empty-state">No regional intelligence available.</div>';

            return;

        }

        container.innerHTML = data.map(region => {

            const risk =
                region.risk ??
                region.riskLevel ??
                "Unknown";

            return `
                <article class="lg-region-card">

                    <div class="lg-card-top">

                        <div>
                            <span class="lg-eyebrow">
                                ${escapeHTML(region.state || "Northeast India")}
                            </span>

                            <h3>
                                ${escapeHTML(region.name || region.id)}
                            </h3>
                        </div>

                        <span class="lg-risk ${riskClass(risk)}">
                            ${escapeHTML(risk)}
                        </span>

                    </div>

                    <div class="lg-metrics">

                        <div>
                            <span>Rainfall</span>
                            <strong>
                                ${escapeHTML(region.rainfall ?? "—")}
                            </strong>
                        </div>

                        <div>
                            <span>Soil Moisture</span>
                            <strong>
                                ${escapeHTML(region.soilMoisture ?? "—")}
                            </strong>
                        </div>

                        <div>
                            <span>Slope</span>
                            <strong>
                                ${escapeHTML(region.slope ?? "—")}
                            </strong>
                        </div>

                    </div>

                    <div class="lg-actions">

                        <button
                            class="lg-button"
                            data-action="regional"
                            data-region="${escapeHTML(region.id)}">
                            Regional Intelligence
                        </button>

                        <button
                            class="lg-button secondary"
                            data-action="prediction"
                            data-region="${escapeHTML(region.id)}">
                            Prediction
                        </button>

                    </div>

                </article>
            `;

        }).join("");

    }

    function renderSelectedRegion() {

        const region = selectedRegion();

        document
            .querySelectorAll("[data-selected-region]")
            .forEach(element => {

                element.textContent =
                    region
                        ? region.name || region.id
                        : "All Regions";

            });

        document
            .querySelectorAll("[data-selected-state]")
            .forEach(element => {

                element.textContent =
                    region
                        ? region.state || "Northeast India"
                        : "Northeast India";

            });

        if (!region) return;

        document
            .querySelectorAll("[data-selected-risk]")
            .forEach(element => {

                element.textContent =
                    region.risk ??
                    region.riskLevel ??
                    "Unknown";

            });

        document
            .querySelectorAll("[data-selected-rainfall]")
            .forEach(element => {

                element.textContent =
                    region.rainfall ?? "—";

            });

        document
            .querySelectorAll("[data-selected-soil]")
            .forEach(element => {

                element.textContent =
                    region.soilMoisture ?? "—";

            });

        document
            .querySelectorAll("[data-selected-slope]")
            .forEach(element => {

                element.textContent =
                    region.slope ?? "—";

            });

    }

    function renderWeather() {

        const region = selectedRegion();

        const title =
            document.querySelector("[data-weather-region]");

        if (title) {

            title.textContent =
                region
                    ? `${region.name} — ${region.state}`
                    : "Northeast India";

        }

        const rainfall =
            document.querySelector("[data-weather-rainfall]");

        if (rainfall) {

            rainfall.textContent =
                region?.rainfall ?? "Live feed pending";

        }

    }

    function renderTerrain() {

        const region = selectedRegion();

        const fields = {
            slope: region?.slope ?? "—",
            soil: region?.soilMoisture ?? "—"
        };

        Object.entries(fields).forEach(
            ([key, value]) => {

                const element =
                    document.querySelector(
                        `[data-terrain-${key}]`
                    );

                if (element)
                    element.textContent = value;

            }
        );

    }

    function renderInfrastructure() {

        const region = selectedRegion();

        const element =
            document.querySelector(
                "[data-infrastructure-region]"
            );

        if (element) {

            element.textContent =
                region
                    ? `${region.name} — ${region.state}`
                    : "All monitored regions";

        }

    }

    function renderAIInsights() {

        const region = selectedRegion();

        const container =
            document.querySelector(
                "[data-ai-insights]"
            );

        if (!container) return;

        if (!region) {

            container.innerHTML = `
                <div class="lg-insight">
                    <strong>Regional context required</strong>
                    <p>
                        Select a monitored region to generate
                        contextual landslide intelligence.
                    </p>
                </div>
            `;

            return;

        }

        let analysis = null;

        try {

            if (
                LANDGUARD.Intelligence &&
                typeof LANDGUARD.Intelligence.analyze === "function"
            ) {

                analysis =
                    LANDGUARD.Intelligence.analyze(region);

            }

        } catch (error) {

            console.warn(
                "AI intelligence analysis unavailable:",
                error
            );

        }

        const risk =
            region.risk ??
            region.riskLevel ??
            "Unknown";

        container.innerHTML = `

            <div class="lg-insight">

                <span class="lg-eyebrow">
                    REGIONAL ASSESSMENT
                </span>

                <h3>
                    ${escapeHTML(region.name || region.id)}
                </h3>

                <p>
                    Current regional conditions indicate a
                    <strong>${escapeHTML(risk)}</strong>
                    landslide-risk classification.
                </p>

            </div>

            <div class="lg-insight-grid">

                <div class="lg-insight">
                    <span>Rainfall</span>
                    <strong>
                        ${escapeHTML(region.rainfall ?? "—")}
                    </strong>
                </div>

                <div class="lg-insight">
                    <span>Soil Moisture</span>
                    <strong>
                        ${escapeHTML(region.soilMoisture ?? "—")}
                    </strong>
                </div>

                <div class="lg-insight">
                    <span>Slope</span>
                    <strong>
                        ${escapeHTML(region.slope ?? "—")}
                    </strong>
                </div>

                <div class="lg-insight">
                    <span>Engine</span>
                    <strong>
                        ${analysis ? "Active" : "Ready"}
                    </strong>
                </div>

            </div>
        `;

    }

    function bindActions() {

        document.addEventListener(
            "click",
            event => {

                const button =
                    event.target.closest(
                        "[data-action]"
                    );

                if (!button) return;

                const action =
                    button.dataset.action;

                const region =
                    button.dataset.region ||
                    APP?.state?.regionId;

                switch (action) {

                    case "regional":
                        go(
                            "regional-intelligence.html",
                            region
                        );
                        break;

                    case "prediction":
                        go(
                            "predictions.html",
                            region
                        );
                        break;

                    case "environment":
                        go(
                            "environment.html",
                            region
                        );
                        break;

                    case "terrain":
                        go(
                            "terrain.html",
                            region
                        );
                        break;

                    case "infrastructure":
                        go(
                            "infrastructure.html",
                            region
                        );
                        break;

                    case "analytics":
                        go(
                            "analytics.html",
                            region
                        );
                        break;

                    case "warning":
                        go(
                            "early-warning.html",
                            region
                        );
                        break;

                    case "reports":
                        go(
                            "reports.html",
                            region
                        );
                        break;

                }

            }
        );

    }

    function initialize() {

        renderSelectedRegion();
        renderRegionCards();
        renderWeather();
        renderTerrain();
        renderInfrastructure();
        renderAIInsights();

        bindActions();

    }

    window.LANDGUARD.MissingPages = {
        init: initialize,
        render: initialize
    };

    document.addEventListener(
        "DOMContentLoaded",
        initialize
    );

})();
