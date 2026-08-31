document.addEventListener(
    "DOMContentLoaded",
    () => {

        document
            .querySelectorAll(
                "[data-go]"
            )
            .forEach(button => {

                button.addEventListener(
                    "click",
                    event => {

                        event.preventDefault();

                        const page =
                            button.dataset.go;

                        const region =
                            button.dataset.region ||
                            LANDGUARD.APP.state.regionId;


                        LANDGUARD.APP.navigate(
                            page,
                            {
                                region
                            }
                        );

                    }
                );

            });

    }
);
