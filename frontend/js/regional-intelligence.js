/*
 * LANDGUARD-AI
 * Regional Intelligence Page Controller
 */

document.addEventListener("DOMContentLoaded", () => {

    const regions =
        window.LANDGUARD?.getRegions?.() || [];

    if (!regions.length) {
        console.warn("LANDGUARD: No regional data available.");
        return;
    }

    const regionId =
        window.LANDGUARD?.APP?.state?.regionId;

    const selectedRegion =
        regionId
            ? window.LANDGUARD.getRegion(regionId)
            : regions
                .slice()
                .sort((a, b) => b.risk - a.risk)[0];

    if (!selectedRegion) {
        console.warn("LANDGUARD: Selected region not found.");
        return;
    }

    updateRegionalInterface(selectedRegion);
    bindRegionSelection(regions);

});


function updateRegionalInterface(region) {

    const setText = (selector, value) => {

        const element =
            document.querySelector(selector);

        if (element) {
            element.textContent = value;
        }

    };


    setText(
        "[data-selected-region]",
        region.name
    );

    setText(
        "[data-selected-state]",
        region.state
    );

    setText(
        "[data-selected-risk]",
        `${region.risk}%`
    );

    setText(
        "[data-selected-rainfall]",
        `${region.rainfall} mm`
    );

    setText(
        "[data-selected-soil]",
        `${region.soilMoisture}%`
    );

    setText(
        "[data-selected-slope]",
        `${region.slope}°`
    );


    const riskLevel =
        window.LANDGUARD?.getRiskLevel
            ? window.LANDGUARD.getRiskLevel(region.risk)
            : "unknown";


    setText(
        "[data-selected-risk-level]",
        riskLevel.toUpperCase()
    );


    const riskBars =
        document.querySelectorAll(
            "[data-risk-bar]"
        );


    riskBars.forEach(bar => {

        bar.style.width =
            `${Math.min(region.risk, 100)}%`;

    });


    const factors =
        document.querySelector(
            "[data-risk-factors]"
        );


    if (factors && Array.isArray(region.factors)) {

        factors.innerHTML =
            region.factors
                .map(
                    factor =>
                        `<li>${escapeHTML(factor)}</li>`
                )
                .join("");

    }


    console.log(
        "LANDGUARD Regional Intelligence:",
        region
    );

}


function bindRegionSelection(regions) {

    document
        .querySelectorAll("[data-region-id]")
        .forEach(element => {

            element.addEventListener(
                "click",
                () => {

                    const id =
                        element.dataset.regionId;

                    const region =
                        regions.find(
                            item => item.id === id
                        );

                    if (!region) return;

                    if (
                        window.LANDGUARD?.APP
                    ) {

                        window.LANDGUARD.APP.setRegion(
                            region.id
                        );

                    }

                    updateRegionalInterface(
                        region
                    );

                }
            );

        });

}


function escapeHTML(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}
