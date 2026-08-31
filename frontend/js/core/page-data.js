/*
 * LANDGUARD AI
 * Page Data Bridge
 */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        if (!window.LANDGUARD) {

            console.error(
                "LANDGUARD data engine not loaded."
            );

            return;

        }


        const stats =
            LANDGUARD.getStatistics();


        document
            .querySelectorAll(
                "[data-lg-stat]"
            )
            .forEach(element => {

                const key =
                    element.dataset.lgStat;

                if (
                    Object.prototype
                        .hasOwnProperty
                        .call(stats, key)
                ) {

                    element.textContent =
                        stats[key];

                }

            });


        document
            .querySelectorAll(
                "[data-lg-system]"
            )
            .forEach(element => {

                const key =
                    element.dataset.lgSystem;

                if (
                    LANDGUARD.state.system[key]
                ) {

                    element.textContent =
                        LANDGUARD.state.system[key];

                }

            });

    }
);
