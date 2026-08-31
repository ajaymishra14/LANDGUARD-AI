/*
 * LANDGUARD-AI
 * Risk Intelligence / Risk Map
 * Live backend integration
 */

document.addEventListener("DOMContentLoaded", async () => {

    console.log("LANDGUARD: Loading live risk intelligence...");

    if (!window.LANDGUARD?.API?.regions) {
        console.error("LANDGUARD API regions endpoint unavailable.");
        return;
    }

    try {

        const response = await LANDGUARD.API.regions();
        const regions = response?.data || [];

        console.log("LANDGUARD: Regions received:", regions);

        if (!regions.length) {
            console.warn("LANDGUARD: No regions returned.");
            return;
        }

        updateRiskSummary(regions);
        updateRegionElements(regions);
        renderBackendRegionList(regions);

        document.documentElement.dataset.riskMapStatus = "online";

    } catch (error) {

        console.error(
            "LANDGUARD: Risk intelligence connection failed:",
            error
        );

        document.documentElement.dataset.riskMapStatus = "offline";
    }

});


function updateRiskSummary(regions) {

    const highRisk = regions.filter(
        region =>
            String(region.risk_level).toUpperCase() === "HIGH"
    );

    const criticalRisk = regions.filter(
        region =>
            String(region.risk_level).toUpperCase() === "CRITICAL"
    );

    const averageRisk =
        Math.round(
            regions.reduce(
                (sum, region) =>
                    sum + Number(region.risk || 0),
                0
            ) / regions.length
        );

    setValue(
        "[data-risk-regions]",
        regions.length
    );

    setValue(
        "[data-high-risk-regions]",
        highRisk.length
    );

    setValue(
        "[data-critical-risk-regions]",
        criticalRisk.length
    );

    setValue(
        "[data-average-risk]",
        `${averageRisk}%`
    );

}


function updateRegionElements(regions) {

    regions.forEach((region, index) => {

        const number = index + 1;

        setValue(
            `[data-region="${number}-name"]`,
            region.name
        );

        setValue(
            `[data-region="${number}-risk"]`,
            `${region.risk}%`
        );

        setValue(
            `[data-region="${number}-level"]`,
            region.risk_level
        );

        setValue(
            `[data-region="${number}-rainfall"]`,
            `${region.rainfall}%`
        );

        setValue(
            `[data-region="${number}-soil"]`,
            `${region.soil_moisture}%`
        );

        setValue(
            `[data-region="${number}-slope"]`,
            `${region.slope}%`
        );

        setValue(
            `[data-region="${number}-status"]`,
            region.status
        );

    });


    /*
     * Update common existing risk elements.
     */

    const riskElements = document.querySelectorAll(
        ".risk-value, .risk-score, [data-risk-value]"
    );

    riskElements.forEach((element, index) => {

        if (regions[index]) {
            element.textContent =
                `${regions[index].risk}%`;
        }

    });

}


function renderBackendRegionList(regions) {

    const container =
        document.querySelector("[data-risk-region-list]");

    /*
     * Only replace content when the page explicitly
     * provides a backend container.
     */

    if (!container) {
        return;
    }

    container.innerHTML = regions.map(region => {

        const risk = Number(region.risk || 0);

        return `
            <article
                class="risk-region-item"
                data-risk-level="${escapeHTML(
                    String(region.risk_level || "")
                        .toLowerCase()
                )}"
            >

                <div class="risk-region-main">

                    <strong>
                        ${escapeHTML(region.name)}
                    </strong>

                    <span>
                        ${escapeHTML(region.state)}
                    </span>

                </div>

                <div class="risk-region-score">

                    <strong>
                        ${risk}%
                    </strong>

                    <span>
                        ${escapeHTML(region.risk_level)}
                    </span>

                </div>

                <div class="risk-region-factors">

                    <span>
                        Rainfall ${region.rainfall}%
                    </span>

                    <span>
                        Soil ${region.soil_moisture}%
                    </span>

                    <span>
                        Slope ${region.slope}%
                    </span>

                </div>

            </article>
        `;

    }).join("");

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


function escapeHTML(value) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}
