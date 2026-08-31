(function () {
    "use strict";

    const $ = (id) => document.getElementById(id);

    const severity = $("severity");
    const population = $("population");
    const safeZones = $("safeZones");
    const medical = $("medical");
    const rescue = $("rescue");
    const roads = $("roads");

    const readinessScore = $("readinessScore");
    const readinessStatus = $("readinessStatus");
    const evacuationMetric = $("evacuationMetric");
    const rescueMetric = $("rescueMetric");
    const medicalMetric = $("medicalMetric");
    const routeMetric = $("routeMetric");
    const recommendation = $("recommendation");
    const planSteps = $("planSteps");

    if (!severity || !readinessScore) {
        console.warn("LANDGUARD Response Planner: UI not found.");
        return;
    }

    /*
     * ------------------------------------------------------------
     * LANDGUARD CONTEXT
     * ------------------------------------------------------------
     * Read existing LANDGUARD intelligence when available.
     * The planner remains functional even if a page is opened
     * without the complete data engine.
     */

    function getLANDGUARDContext() {
        const state = window.LANDGUARD?.state;

        if (!state) {
            return {
                regions: [],
                alerts: [],
                predictions: [],
                system: {}
            };
        }

        return {
            regions: Array.isArray(state.regions)
                ? state.regions
                : [],

            alerts: Array.isArray(state.alerts)
                ? state.alerts
                : [],

            predictions: Array.isArray(state.predictions)
                ? state.predictions
                : [],

            system: state.system || {}
        };
    }


    function getRiskContext() {
        const context = getLANDGUARDContext();

        let highestRisk = 0;
        let criticalRegions = 0;
        let warningRegions = 0;

        context.regions.forEach(region => {
            const score = Number(
                region.riskScore ??
                region.risk ??
                region.score ??
                0
            );

            if (score > highestRisk) {
                highestRisk = score;
            }

            if (score >= 75) {
                criticalRegions++;
            } else if (score >= 45) {
                warningRegions++;
            }
        });

        context.alerts.forEach(alert => {
            const level = String(
                alert.level ??
                alert.severity ??
                alert.status ??
                ""
            ).toLowerCase();

            if (
                level.includes("critical") ||
                level.includes("high")
            ) {
                criticalRegions++;
            }
        });

        return {
            highestRisk: Math.min(100, highestRisk),
            criticalRegions,
            warningRegions,
            regions: context.regions.length,
            alerts: context.alerts.length
        };
    }


    function calculate() {

        const people = Math.max(
            Number(population.value) || 0,
            0
        );

        const zones = Math.max(
            Number(safeZones.value) || 0,
            0
        );

        const medicalUnits = Math.max(
            Number(medical.value) || 0,
            0
        );

        const rescueTeams = Math.max(
            Number(rescue.value) || 0,
            0
        );

        const routeAccess = Number(roads.value) || 0;

        const risk = getRiskContext();

        const severityWeights = {
            low: 0.95,
            moderate: 0.82,
            high: 0.62,
            critical: 0.42
        };

        let severityFactor =
            severityWeights[severity.value] ?? 0.82;

        /*
         * Existing LANDGUARD intelligence influences
         * operational readiness.
         */

        if (risk.highestRisk >= 75) {
            severityFactor *= 0.90;
        }

        if (risk.criticalRegions > 0) {
            severityFactor *= 0.94;
        }

        const evacuationCapacity =
            Math.min(
                (zones * 2500) /
                Math.max(people, 1),
                1
            ) * 100;

        const rescueCapacity =
            Math.min(
                rescueTeams /
                Math.max(people / 3000, 1),
                1
            ) * 100;

        const medicalCoverage =
            Math.min(
                medicalUnits /
                Math.max(people / 1000, 1),
                1
            ) * 100;

        const readiness = Math.round(
            (
                evacuationCapacity * 0.35 +
                rescueCapacity * 0.25 +
                medicalCoverage * 0.20 +
                routeAccess * 0.20
            ) * severityFactor
        );

        return {
            readiness: Math.max(
                0,
                Math.min(100, readiness)
            ),

            evacuationCapacity:
                Math.round(evacuationCapacity),

            rescueCapacity:
                Math.round(rescueCapacity),

            medicalCoverage:
                Math.round(medicalCoverage),

            routeAccess,

            risk
        };
    }


    function getStatus(score) {

        if (score >= 75) {
            return {
                label: "READY",
                className: "status-ready"
            };
        }

        if (score >= 45) {
            return {
                label: "LIMITED",
                className: "status-warning"
            };
        }

        return {
            label: "CRITICAL GAP",
            className: "status-critical"
        };
    }


    function generateRecommendation(result) {

        const riskText =
            result.risk.highestRisk >= 75
                ? "Current LANDGUARD intelligence indicates elevated regional risk."
                : "Current LANDGUARD intelligence does not indicate a dominant extreme-risk condition.";

        if (result.readiness >= 75) {
            return (
                "Operational readiness is strong for the configured scenario. " +
                riskText +
                " Maintain continuous monitoring, stage response assets " +
                "near vulnerable zones and keep evacuation corridors ready."
            );
        }

        if (result.readiness >= 45) {
            return (
                "Response capability is limited. " +
                riskText +
                " Prioritize evacuation capacity, route accessibility " +
                "and emergency resource positioning before conditions worsen."
            );
        }

        return (
            "Significant operational gaps are present. " +
            riskText +
            " Escalate preparedness, identify additional evacuation " +
            "capacity and request reinforcement for rescue and medical operations."
        );
    }


    function generateSteps(result) {

        const steps = [];

        if (
            severity.value === "critical" ||
            severity.value === "high" ||
            result.risk.highestRisk >= 75
        ) {
            steps.push(
                "Activate emergency command coordination and escalate the incident response level."
            );
        }

        if (result.evacuationCapacity < 60) {
            steps.push(
                "Increase evacuation capacity and identify additional safe zones for exposed populations."
            );
        } else {
            steps.push(
                "Prepare designated safe zones and establish controlled evacuation procedures."
            );
        }

        if (result.routeAccess < 50) {
            steps.push(
                "Deploy route-assessment teams and establish alternate emergency access corridors."
            );
        } else {
            steps.push(
                "Keep primary evacuation corridors monitored and operational."
            );
        }

        if (result.rescueCapacity < 60) {
            steps.push(
                "Request additional search-and-rescue teams and stage them near priority zones."
            );
        } else {
            steps.push(
                "Stage rescue teams near the highest-risk operational areas."
            );
        }

        if (result.medicalCoverage < 60) {
            steps.push(
                "Increase medical capacity and prepare emergency treatment points."
            );
        } else {
            steps.push(
                "Position medical units close to evacuation and response zones."
            );
        }

        if (result.risk.criticalRegions > 0) {
            steps.push(
                `Coordinate response resources around ${result.risk.criticalRegions} high-priority LANDGUARD risk area(s).`
            );
        }

        steps.push(
            "Continue LANDGUARD-AI monitoring and reassess the response plan whenever environmental intelligence changes."
        );

        return steps;
    }


    function render() {

        const result = calculate();
        const status = getStatus(result.readiness);

        readinessScore.textContent =
            result.readiness + "%";

        readinessStatus.textContent =
            status.label;

        readinessStatus.className =
            "status " + status.className;

        evacuationMetric.textContent =
            result.evacuationCapacity + "%";

        rescueMetric.textContent =
            result.rescueCapacity + "%";

        medicalMetric.textContent =
            result.medicalCoverage + "%";

        routeMetric.textContent =
            result.routeAccess + "%";

        recommendation.textContent =
            generateRecommendation(result);

        planSteps.innerHTML =
            generateSteps(result)
                .map(
                    (step, index) =>
                        `<div class="plan-step" data-step="${index + 1}">
                            ${step}
                        </div>`
                )
                .join("");

        /*
         * Expose the current operational plan globally.
         * Other LANDGUARD pages can consume this later.
         */

        window.LANDGUARD = window.LANDGUARD || {};

        window.LANDGUARD.responsePlan = {
            generatedAt: new Date().toISOString(),
            severity: severity.value,
            population: Number(population.value) || 0,
            safeZones: Number(safeZones.value) || 0,
            medicalUnits: Number(medical.value) || 0,
            rescueTeams: Number(rescue.value) || 0,
            routeAccess: Number(roads.value) || 0,
            readiness: result.readiness,
            riskContext: result.risk,
            steps: generateSteps(result)
        };

        console.log(
            "LANDGUARD Response Plan:",
            window.LANDGUARD.responsePlan
        );
    }


    function reset() {

        severity.value = "moderate";
        population.value = 5000;
        safeZones.value = 4;
        medical.value = 6;
        rescue.value = 5;
        roads.value = 75;

        render();
    }


    $("generatePlan")?.addEventListener(
        "click",
        render
    );

    $("resetPlan")?.addEventListener(
        "click",
        reset
    );


    [
        severity,
        population,
        safeZones,
        medical,
        rescue,
        roads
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


    /*
     * LANDGUARD may finish loading after this script.
     * Render immediately and refresh once the DOM is ready.
     */

    render();

    window.addEventListener(
        "DOMContentLoaded",
        render,
        { once: true }
    );

})();
