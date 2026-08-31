/*
 * LANDGUARD-AI
 * Terrain Intelligence
 * Live backend integration
 */

document.addEventListener("DOMContentLoaded", async () => {

    console.log("LANDGUARD: Loading Terrain Intelligence...");

    try {

        const response =
            await LANDGUARD.API.regions();

        const regions =
            response?.data || [];

        if (!regions.length) {
            console.warn(
                "LANDGUARD: No terrain data returned."
            );
            return;
        }

        /*
         * Highest-risk region becomes the
         * primary terrain intelligence context.
         */

        const selected =
            regions
                .slice()
                .sort(
                    (a, b) =>
                        Number(b.risk || 0) -
                        Number(a.risk || 0)
                )[0];

        /*
         * Average regional terrain values.
         */

        const averageSlope =
            average(
                regions.map(
                    region => region.slope
                )
            );

        const averageSoil =
            average(
                regions.map(
                    region => region.soil_moisture
                )
            );

        /*
         * Bind terrain values.
         */

        setText(
            "[data-terrain-slope]",
            `${selected.slope}%`
        );

        setText(
            "[data-selected-slope]",
            `${selected.slope}%`
        );

        setText(
            "[data-terrain-soil]",
            `${selected.soil_moisture}%`
        );

        setText(
            "[data-selected-soil]",
            `${selected.soil_moisture}%`
        );

        /*
         * Additional optional bindings.
         */

        setText(
            "[data-average-slope]",
            `${averageSlope}%`
        );

        setText(
            "[data-average-soil]",
            `${averageSoil}%`
        );

        setText(
            "[data-terrain-region]",
            selected.name
        );

        setText(
            "[data-terrain-risk]",
            `${selected.risk}%`
        );

        setText(
            "[data-terrain-risk-level]",
            selected.risk_level
        );

        /*
         * Environment / prediction navigation.
         */

        setupActions();

        document.documentElement.dataset.terrainStatus =
            "online";

        console.log(
            "LANDGUARD: Terrain Intelligence connected.",
            selected
        );

    } catch (error) {

        console.error(
            "LANDGUARD: Terrain integration failed:",
            error
        );

        document.documentElement.dataset.terrainStatus =
            "offline";
    }

});


function average(values) {

    const numbers =
        values
            .map(Number)
            .filter(
                value => Number.isFinite(value)
            );

    if (!numbers.length) {
        return 0;
    }

    return Math.round(
        numbers.reduce(
            (sum, value) =>
                sum + value,
            0
        ) / numbers.length
    );

}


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

                    if (
                        action ===
                        "environment"
                    ) {
                        window.location.href =
                            "environment.html";
                    }

                    if (
                        action ===
                        "prediction"
                    ) {
                        window.location.href =
                            "predictions.html";
                    }

                }
            );

        });

}
