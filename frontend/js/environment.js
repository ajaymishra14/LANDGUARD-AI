/*
 * LANDGUARD-AI
 * Environment Intelligence
 * Live backend integration
 */

document.addEventListener("DOMContentLoaded", async () => {

    console.log("LANDGUARD: Loading environmental intelligence...");

    if (!window.LANDGUARD?.API?.regions) {
        console.error("LANDGUARD API is unavailable.");
        return;
    }

    try {

        const response = await LANDGUARD.API.regions();
        const regions = response?.data || [];

        if (!regions.length) {
            console.warn("LANDGUARD: No environmental data returned.");
            return;
        }

        console.log(
            "LANDGUARD: Environmental data received:",
            regions
        );

        updateEnvironment(regions);

        document.documentElement.dataset.environmentStatus = "online";

    } catch (error) {

        console.error(
            "LANDGUARD: Environment API error:",
            error
        );

        document.documentElement.dataset.environmentStatus = "offline";
    }

});


function updateEnvironment(regions) {

    const rainfall =
        average(regions.map(region => region.rainfall));

    const soil =
        average(regions.map(region => region.soil_moisture));

    const slope =
        average(regions.map(region => region.slope));

    const risk =
        average(regions.map(region => region.risk));


    /*
     * Explicit data bindings.
     */

    setValue(
        "[data-environment='rainfall']",
        `${rainfall}%`
    );

    setValue(
        "[data-environment='soil_moisture']",
        `${soil}%`
    );

    setValue(
        "[data-environment='slope']",
        `${slope}%`
    );

    setValue(
        "[data-environment='risk']",
        `${risk}%`
    );


    /*
     * Common existing selectors.
     */

    setValue(
        ".rainfall-value",
        `${rainfall}%`
    );

    setValue(
        ".soil-moisture-value",
        `${soil}%`
    );

    setValue(
        ".slope-value",
        `${slope}%`
    );

    setValue(
        ".environment-risk",
        `${risk}%`
    );


    /*
     * Region-level environmental information.
     */

    document
        .querySelectorAll("[data-environment-region]")
        .forEach((element, index) => {

            const region = regions[index];

            if (!region) return;

            element.textContent = region.name;

        });


    document
        .querySelectorAll("[data-environment-rainfall]")
        .forEach((element, index) => {

            const region = regions[index];

            if (!region) return;

            element.textContent =
                `${region.rainfall}%`;

        });


    document
        .querySelectorAll("[data-environment-soil]")
        .forEach((element, index) => {

            const region = regions[index];

            if (!region) return;

            element.textContent =
                `${region.soil_moisture}%`;

        });


    document
        .querySelectorAll("[data-environment-slope]")
        .forEach((element, index) => {

            const region = regions[index];

            if (!region) return;

            element.textContent =
                `${region.slope}%`;

        });

}


function average(values) {

    const numbers =
        values
            .map(Number)
            .filter(value => Number.isFinite(value));

    if (!numbers.length) {
        return 0;
    }

    return Math.round(
        numbers.reduce(
            (sum, value) => sum + value,
            0
        ) / numbers.length
    );

}


function setValue(selector, value) {

    if (
        value === undefined ||
        value === null
    ) {
        return;
    }

    document
        .querySelectorAll(selector)
        .forEach(element => {
            element.textContent = value;
        });

}
