/*
 * LANDGUARD-AI
 * Weather Intelligence
 *
 * Backend + existing weather intelligence bridge.
 */

document.addEventListener("DOMContentLoaded", async () => {

    console.log("LANDGUARD: Initializing Weather Intelligence...");

    try {

        const [weatherResponse, regionsResponse] =
            await Promise.all([
                LANDGUARD.API.weather(),
                LANDGUARD.API.regions()
            ]);

        const weather =
            weatherResponse?.data || {};

        const regions =
            regionsResponse?.data || [];

        console.log("LANDGUARD: Weather API:", weather);
        console.log("LANDGUARD: Environmental regions:", regions);

        /*
         * Backend weather context
         */

        setText(
            "[data-weather-region]",
            weather.region || "Northeast India"
        );

        /*
         * Select the highest-risk region as the
         * primary intelligence region.
         */

        const selectedRegion =
            regions
                .slice()
                .sort(
                    (a, b) =>
                        Number(b.risk || 0) -
                        Number(a.risk || 0)
                )[0];

        if (selectedRegion) {

            setText(
                "[data-weather-rainfall]",
                `${selectedRegion.rainfall}%`
            );

            setText(
                "[data-selected-risk]",
                `${selectedRegion.risk}%`
            );

            setText(
                "[data-selected-soil]",
                `${selectedRegion.soil_moisture}%`
            );

        }

        /*
         * Backend connection indicator.
         */

        document.documentElement.dataset.weatherStatus =
            "online";

        document
            .querySelectorAll(
                "[data-backend-status], .backend-status"
            )
            .forEach(element => {

                element.textContent = "ONLINE";
                element.dataset.status = "online";

            });

        /*
         * Existing action buttons.
         */

        setupActions();

        console.log(
            "LANDGUARD: Weather Intelligence connected."
        );

    } catch (error) {

        console.error(
            "LANDGUARD: Weather integration failed:",
            error
        );

        document.documentElement.dataset.weatherStatus =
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

            button.addEventListener("click", () => {

                const action =
                    button.dataset.action;

                if (action === "environment") {

                    window.location.href =
                        "environment.html";

                }

                if (action === "prediction") {

                    window.location.href =
                        "predictions.html";

                }

            });

        });

}
