document.addEventListener("DOMContentLoaded", () => {

    const zones =
        document.querySelectorAll(".map-zone");

    const selectedZone =
        document.getElementById("selectedZone");

    const zoneStatus =
        document.getElementById("zoneStatus");

    const zoneRisk =
        document.getElementById("zoneRisk");

    const zoneRain =
        document.getElementById("zoneRain");

    const zoneSoil =
        document.getElementById("zoneSoil");

    const riskBar =
        document.getElementById("riskBar");

    const assessment =
        document.getElementById("zoneAssessment");


    function getStatus(risk) {

        if (risk >= 85) return "CRITICAL";
        if (risk >= 70) return "HIGH";
        if (risk >= 40) return "MODERATE";

        return "LOW";
    }


    function getAssessment(risk) {

        if (risk >= 85) {

            return "Critical environmental indicators detected. Immediate operational assessment and continuous monitoring are recommended.";

        }

        if (risk >= 70) {

            return "Multiple risk indicators are elevated. The zone should remain under priority monitoring.";

        }

        if (risk >= 40) {

            return "Moderate susceptibility detected. Continue preventive monitoring and observe environmental changes.";

        }

        return "Current indicators remain comparatively stable. Continue routine monitoring.";

    }


    zones.forEach(zone => {

        zone.addEventListener("click", () => {

            zones.forEach(item => {
                item.classList.remove("selected");
            });

            zone.classList.add("selected");


            const name =
                zone.dataset.zone;

            const risk =
                Number(zone.dataset.risk);

            const rainfall =
                zone.dataset.rainfall;

            const soil =
                zone.dataset.soil;

            const status =
                getStatus(risk);


            selectedZone.textContent =
                name;

            zoneStatus.textContent =
                status;

            zoneStatus.className =
                "zone-status " +
                status.toLowerCase();

            zoneRisk.textContent =
                risk;

            zoneRain.textContent =
                rainfall;

            zoneSoil.textContent =
                soil;

            riskBar.style.width =
                risk + "%";

            assessment.textContent =
                getAssessment(risk);

        });

    });


    /* SEARCH */

    const search =
        document.getElementById("zoneSearch");


    search.addEventListener("input", () => {

        const value =
            search.value.toLowerCase().trim();


        zones.forEach(zone => {

            const name =
                zone.dataset.zone.toLowerCase();


            if (!value || name.includes(value)) {

                zone.style.opacity = "1";
                zone.style.pointerEvents = "auto";

            } else {

                zone.style.opacity = ".18";
                zone.style.pointerEvents = "none";

            }

        });

    });


    /* LAYER CONTROL */

    const layerButtons =
        document.querySelectorAll(
            ".map-control"
        );


    layerButtons.forEach(button => {

        button.addEventListener("click", () => {

            layerButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const layer =
                button.dataset.layer;

            document
                .getElementById("commandMap")
                .dataset.layer = layer;

        });

    });


    /* ZOOM */

    const map =
        document.getElementById("commandMap");

    let zoom = 1;


    document
        .getElementById("zoomIn")
        .addEventListener("click", () => {

            zoom = Math.min(
                zoom + .1,
                1.5
            );

            map.style.transform =
                `scale(${zoom})`;

        });


    document
        .getElementById("zoomOut")
        .addEventListener("click", () => {

            zoom = Math.max(
                zoom - .1,
                1
            );

            map.style.transform =
                `scale(${zoom})`;

        });

});
