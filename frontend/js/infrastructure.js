/*
 * LANDGUARD-AI
 * Infrastructure Intelligence
 * Live backend integration
 */

document.addEventListener("DOMContentLoaded", async () => {

    console.log(
        "LANDGUARD: Loading Infrastructure Intelligence..."
    );

    try {

        const response =
            await LANDGUARD.API.infrastructure();

        const infrastructure =
            response?.data || [];

        console.log(
            "LANDGUARD: Infrastructure API:",
            infrastructure
        );

        if (!infrastructure.length) {
            console.warn(
                "LANDGUARD: No infrastructure data returned."
            );
            return;
        }

        /*
         * Highest-risk region is used as the
         * primary infrastructure context.
         */

        const selected =
            infrastructure
                .slice()
                .sort(
                    (a, b) =>
                        Number(b.risk || 0) -
                        Number(a.risk || 0)
                )[0];

        /*
         * Global metrics.
         */

        const highRisk =
            infrastructure.filter(
                item =>
                    item.infrastructure_risk === "CRITICAL" ||
                    item.infrastructure_risk === "HIGH"
            ).length;

        const averageRisk =
            Math.round(
                infrastructure.reduce(
                    (sum, item) =>
                        sum + Number(item.risk || 0),
                    0
                ) / infrastructure.length
            );

        /*
         * Existing page.
         */

        setText(
            "[data-infrastructure-region]",
            selected.region || "All monitored regions"
        );

        /*
         * Optional intelligence fields.
         * These activate automatically if the HTML
         * contains the corresponding attributes.
         */

        setText(
            "[data-infrastructure-risk]",
            `${selected.risk}%`
        );

        setText(
            "[data-infrastructure-risk-level]",
            selected.infrastructure_risk
        );

        setText(
            "[data-infrastructure-slope]",
            `${selected.slope}%`
        );

        setText(
            "[data-infrastructure-soil]",
            `${selected.soil_moisture}%`
        );

        setText(
            "[data-infrastructure-rainfall]",
            `${selected.rainfall}%`
        );

        setText(
            "[data-infrastructure-high-risk]",
            highRisk
        );

        setText(
            "[data-infrastructure-average-risk]",
            `${averageRisk}%`
        );

        setupActions();

        document.documentElement.dataset.infrastructureStatus =
            "online";

        console.log(
            "LANDGUARD: Infrastructure Intelligence connected."
        );

    } catch (error) {

        console.error(
            "LANDGUARD: Infrastructure integration failed:",
            error
        );

        document.documentElement.dataset.infrastructureStatus =
            "offline";
    }

});


function setText(selector, value) {

    document
        .querySelectorAll(selector)
        .forEach(element => {

            element.textContent =
                value ?? "—";

        });

}


function setupActions() {

    document
        .querySelectorAll("[data-action]")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const action =
                        button.dataset.action;

                    const routes = {
                        prediction:
                            "predictions.html",

                        analytics:
                            "analytics.html",

                        warning:
                            "early-warning.html"
                    };

                    if (routes[action]) {
                        window.location.href =
                            routes[action];
                    }

                }
            );

        });

}
