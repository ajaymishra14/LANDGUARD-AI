/*
 * LANDGUARD-AI
 * Selected Context UI
 */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        if (
            !window.LANDGUARD ||
            !LANDGUARD.APP
        ) {
            return;
        }


        const region =
            LANDGUARD.APP.getRegion();


        document
            .querySelectorAll(
                "[data-selected-region]"
            )
            .forEach(element => {

                if (region) {

                    element.textContent =
                        region.name;

                } else {

                    element.textContent =
                        "All Regions";

                }

            });


        document
            .querySelectorAll(
                "[data-selected-state]"
            )
            .forEach(element => {

                if (region) {

                    element.textContent =
                        region.state;

                } else {

                    element.textContent =
                        "Northeast India";

                }

            });


        if (!region) {
            return;
        }


        document
            .querySelectorAll(
                "[data-selected-risk]"
            )
            .forEach(element => {

                element.textContent =
                    region.risk;

            });


        document
            .querySelectorAll(
                "[data-selected-rainfall]"
            )
            .forEach(element => {

                element.textContent =
                    region.rainfall;

            });


        document
            .querySelectorAll(
                "[data-selected-soil]"
            )
            .forEach(element => {

                element.textContent =
                    region.soilMoisture;

            });


        document
            .querySelectorAll(
                "[data-selected-slope]"
            )
            .forEach(element => {

                element.textContent =
                    region.slope;

            });

    }
);
