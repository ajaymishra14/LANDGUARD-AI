(function () {
    "use strict";

    const $ = id => document.getElementById(id);

    const exposedPopulation = $("exposedPopulation");
    const safeZoneCount = $("safeZoneCount");
    const zoneCapacity = $("zoneCapacity");
    const availableVehicles = $("availableVehicles");
    const vehicleCapacity = $("vehicleCapacity");
    const routeCondition = $("routeCondition");

    const capacityScore = $("capacityScore");
    const capacityStatus = $("capacityStatus");

    const populationCoverage = $("populationCoverage");
    const transportCapacity = $("transportCapacity");
    const zoneCoverage = $("zoneCoverage");
    const routeConditionMetric = $("routeConditionMetric");

    const priorityList = $("priorityList");
    const routeList = $("routeList");

    if (!capacityScore) {
        console.warn("LANDGUARD Evacuation Planner UI not found.");
        return;
    }


    function getResponseContext() {

        const plan =
            window.LANDGUARD?.responsePlan;

        if (!plan) {
            return null;
        }

        return plan;
    }


    function calculate() {

        const population =
            Math.max(
                Number(exposedPopulation.value) || 0,
                0
            );

        const zones =
            Math.max(
                Number(safeZoneCount.value) || 0,
                0
            );

        const capacity =
            Math.max(
                Number(zoneCapacity.value) || 0,
                0
            );

        const vehicles =
            Math.max(
                Number(availableVehicles.value) || 0,
                0
            );

        const peoplePerVehicle =
            Math.max(
                Number(vehicleCapacity.value) || 1,
                1
            );

        const route =
            Number(routeCondition.value) || 0;

        const totalZoneCapacity =
            zones * capacity;

        const totalTransportCapacity =
            vehicles * peoplePerVehicle;

        const populationCovered =
            Math.min(
                totalZoneCapacity / Math.max(population, 1),
                1
            ) * 100;

        const transportCovered =
            Math.min(
                totalTransportCapacity / Math.max(population, 1),
                1
            ) * 100;

        const readiness =
            Math.round(
                (
                    populationCovered * 0.45 +
                    transportCovered * 0.35 +
                    route * 0.20
                )
            );

        return {
            population,
            zones,
            capacity,
            vehicles,
            peoplePerVehicle,
            route,
            totalZoneCapacity,
            totalTransportCapacity,
            populationCovered:
                Math.round(populationCovered),
            transportCovered:
                Math.round(transportCovered),
            readiness:
                Math.min(100, Math.max(0, readiness))
        };
    }


    function getStatus(score) {

        if (score >= 75) {
            return {
                text: "READY",
                className: "good"
            };
        }

        if (score >= 45) {
            return {
                text: "LIMITED",
                className: "warning"
            };
        }

        return {
            text: "CRITICAL",
            className: "critical"
        };
    }


    function renderPriority(result) {

        const steps = [];

        if (result.population > 0) {
            steps.push([
                "Priority 1",
                "Children, elderly people, injured persons and other mobility-limited populations."
            ]);
        }

        if (result.route < 50) {
            steps.push([
                "Priority 2",
                "Move populations through verified alternate corridors while blocked routes are assessed."
            ]);
        } else {
            steps.push([
                "Priority 2",
                "Move residents from the highest-risk exposure zones toward designated safe zones."
            ]);
        }

        if (result.transportCovered < 60) {
            steps.push([
                "Priority 3",
                "Request additional evacuation vehicles and establish transport staging points."
            ]);
        } else {
            steps.push([
                "Priority 3",
                "Stage transport assets at high-density population collection points."
            ]);
        }

        steps.push([
            "Priority 4",
            "Maintain continuous LANDGUARD monitoring and dynamically update evacuation priorities."
        ]);

        priorityList.innerHTML =
            steps.map(item => `
                <div class="priority-item">
                    <strong>${item[0]}</strong>
                    <span>${item[1]}</span>
                </div>
            `).join("");
    }


    function renderRoutes(result) {

        const routes = [];

        if (result.route >= 75) {

            routes.push({
                name: "Primary Evacuation Corridor",
                description:
                    "Suitable for controlled population movement.",
                status: "AVAILABLE"
            });

            routes.push({
                name: "Secondary Relief Corridor",
                description:
                    "Keep available as overflow capacity.",
                status: "STANDBY"
            });

        } else if (result.route >= 50) {

            routes.push({
                name: "Primary Evacuation Corridor",
                description:
                    "Use with traffic control and continuous monitoring.",
                status: "RESTRICTED"
            });

            routes.push({
                name: "Alternate Corridor",
                description:
                    "Recommended for overflow movement.",
                status: "STANDBY"
            });

        } else if (result.route > 0) {

            routes.push({
                name: "Primary Corridor",
                description:
                    "Severely restricted. Field verification required.",
                status: "HIGH RISK"
            });

            routes.push({
                name: "Emergency Alternate Route",
                description:
                    "Prioritize route clearance and verification.",
                status: "PRIORITY"
            });

        } else {

            routes.push({
                name: "Primary Corridor",
                description:
                    "Route currently unavailable.",
                status: "BLOCKED"
            });

            routes.push({
                name: "Emergency Alternate Route",
                description:
                    "Identify and validate an alternate evacuation corridor.",
                status: "URGENT"
            });
        }

        routeList.innerHTML =
            routes.map(route => `
                <div class="route">
                    <div>
                        <strong>${route.name}</strong>
                        <span>${route.description}</span>
                    </div>
                    <div class="route-status">
                        ${route.status}
                    </div>
                </div>
            `).join("");
    }


    function render() {

        /*
         * If Response Planner already produced a plan,
         * use its values as intelligent defaults.
         */

        const response =
            getResponseContext();

        if (response) {

            if (
                Number(exposedPopulation.value) === 5000 &&
                response.population > 0
            ) {
                exposedPopulation.value =
                    response.population;
            }

            if (
                Number(safeZoneCount.value) === 4 &&
                response.safeZones > 0
            ) {
                safeZoneCount.value =
                    response.safeZones;
            }
        }

        const result = calculate();
        const status = getStatus(result.readiness);

        capacityScore.textContent =
            result.readiness + "%";

        capacityStatus.textContent =
            status.text;

        capacityStatus.className =
            "evac-status " +
            status.className;

        populationCoverage.textContent =
            result.populationCovered + "%";

        transportCapacity.textContent =
            result.transportCovered + "%";

        zoneCoverage.textContent =
            result.totalZoneCapacity.toLocaleString();

        routeConditionMetric.textContent =
            result.route + "%";

        renderPriority(result);
        renderRoutes(result);


        window.LANDGUARD =
            window.LANDGUARD || {};

        window.LANDGUARD.evacuationPlan = {
            generatedAt:
                new Date().toISOString(),

            population:
                result.population,

            safeZones:
                result.zones,

            safeZoneCapacity:
                result.totalZoneCapacity,

            transportCapacity:
                result.totalTransportCapacity,

            routeCondition:
                result.route,

            readiness:
                result.readiness
        };

        console.log(
            "LANDGUARD Evacuation Plan:",
            window.LANDGUARD.evacuationPlan
        );
    }


    $("generateEvacuation")
        ?.addEventListener(
            "click",
            render
        );


    $("resetEvacuation")
        ?.addEventListener(
            "click",
            () => {

                exposedPopulation.value = 5000;
                safeZoneCount.value = 4;
                zoneCapacity.value = 2500;
                availableVehicles.value = 30;
                vehicleCapacity.value = 40;
                routeCondition.value = 75;

                render();
            }
        );


    [
        exposedPopulation,
        safeZoneCount,
        zoneCapacity,
        availableVehicles,
        vehicleCapacity,
        routeCondition
    ].forEach(element => {

        element.addEventListener(
            "input",
            render
        );

        element.addEventListener(
            "change",
            render
        );
    });


    render();

})();
