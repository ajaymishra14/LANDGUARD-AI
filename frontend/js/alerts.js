/*
 * LANDGUARD-AI
 * Alerts — Live Backend Integration
 */

document.addEventListener("DOMContentLoaded", async () => {

    console.log("LANDGUARD: Loading live alerts...");

    if (!window.LANDGUARD?.API?.alerts) {
        console.error("LANDGUARD API alerts endpoint unavailable.");
        return;
    }

    try {

        const response = await LANDGUARD.API.alerts();
        const alerts = response?.data || [];

        console.log("LANDGUARD: Alerts received:", alerts);

        if (!alerts.length) {
            console.warn("LANDGUARD: No alerts returned.");
            return;
        }

        updateAlertCounts(alerts);
        updateAlertElements(alerts);
        setupAlertFilters();

        document.documentElement.dataset.alertsStatus = "online";

    } catch (error) {

        console.error(
            "LANDGUARD: Failed to load alerts:",
            error
        );

        document.documentElement.dataset.alertsStatus = "offline";
    }
});


function updateAlertCounts(alerts) {

    const active = alerts.filter(
        alert =>
            String(alert.status).toUpperCase() === "ACTIVE"
    );

    const critical = alerts.filter(
        alert =>
            String(alert.severity).toUpperCase() === "CRITICAL"
    );

    setValue(
        "[data-alert-count]",
        active.length
    );

    setValue(
        "[data-critical-alert-count]",
        critical.length
    );

    setValue(
        "#active-alerts",
        active.length
    );

}


function updateAlertElements(alerts) {

    /*
     * Explicit backend alert container.
     */

    const container =
        document.querySelector("[data-alerts-list]");

    if (container) {

        container.innerHTML = alerts.map(alert => {

            const severity =
                String(alert.severity || "UNKNOWN").toUpperCase();

            return `
                <article
                    class="warning-alert backend-alert"
                    data-level="${escapeHTML(severity.toLowerCase())}"
                >

                    <div class="alert-main">

                        <div class="alert-severity">
                            ${escapeHTML(severity)}
                        </div>

                        <div class="alert-details">

                            <strong>
                                ${escapeHTML(alert.region)}
                            </strong>

                            <p>
                                ${escapeHTML(alert.message)}
                            </p>

                            <span>
                                Status:
                                ${escapeHTML(alert.status)}
                            </span>

                        </div>

                    </div>

                </article>
            `;

        }).join("");

    }


    /*
     * Update existing alert cards without destroying
     * the current design.
     */

    const existingAlerts =
        document.querySelectorAll(".warning-alert");

    alerts.forEach((alert, index) => {

        const element = existingAlerts[index];

        if (!element) return;

        element.dataset.level =
            String(alert.severity || "")
                .toLowerCase();

        const region =
            element.querySelector(
                "[data-alert-region], .alert-region"
            );

        const message =
            element.querySelector(
                "[data-alert-message], .alert-message"
            );

        const severity =
            element.querySelector(
                "[data-alert-severity], .alert-severity"
            );

        if (region) {
            region.textContent = alert.region;
        }

        if (message) {
            message.textContent = alert.message;
        }

        if (severity) {
            severity.textContent = alert.severity;
        }

    });

}


function setupAlertFilters() {

    document
        .querySelectorAll(".alert-filter")
        .forEach(filter => {

            filter.addEventListener("click", () => {

                const level =
                    filter.dataset.level ||
                    filter.dataset.filter ||
                    "all";

                document
                    .querySelectorAll(".warning-alert")
                    .forEach(alert => {

                        const alertLevel =
                            String(
                                alert.dataset.level || ""
                            ).toLowerCase();

                        if (
                            level === "all" ||
                            alertLevel ===
                                String(level).toLowerCase()
                        ) {
                            alert.style.display = "";
                        } else {
                            alert.style.display = "none";
                        }

                    });

                document
                    .querySelectorAll(".alert-filter")
                    .forEach(item =>
                        item.classList.remove("active")
                    );

                filter.classList.add("active");

            });

        });

}


function setValue(selector, value) {

    document
        .querySelectorAll(selector)
        .forEach(element => {
            element.textContent = value ?? "0";
        });

}


function escapeHTML(value) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}
