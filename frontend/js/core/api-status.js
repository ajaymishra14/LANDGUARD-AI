document.addEventListener(
    "DOMContentLoaded",
    async () => {

        const indicators =
            document.querySelectorAll(
                "[data-api-status]"
            );


        if (!indicators.length) {
            return;
        }


        try {

            await LANDGUARD.API.health();

            indicators.forEach(
                element => {

                    element.textContent =
                        "BACKEND ONLINE";

                    element.classList.add(
                        "online"
                    );

                }
            );

        }

        catch (error) {

            console.warn(
                "Backend unavailable:",
                error.message
            );


            indicators.forEach(
                element => {

                    element.textContent =
                        "BACKEND OFFLINE";

                    element.classList.add(
                        "offline"
                    );

                }
            );

        }

    }
);
