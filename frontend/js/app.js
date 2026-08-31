/*
 * LANDGUARD-AI
 * Application bootstrap
 */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof LANDGUARD === "undefined") {
        console.error("LANDGUARD core failed to initialize.");
        return;
    }

    console.log(
        "LANDGUARD AI Command Center initialized."
    );

    if (window.LANDGUARD?.refresh) {
        LANDGUARD.refresh();
    }

    document.documentElement
        .setAttribute(
            "data-landguard-ready",
            "true"
        );

    window.dispatchEvent(
        new CustomEvent(
            "landguard:ready",
            {
                detail: {
                    version:
                        LANDGUARD.version || "1.0.0"
                }
            }
        )
    );

});
