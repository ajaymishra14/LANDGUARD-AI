(function () {
    "use strict";

    const rainfall = document.getElementById("rainfall");
    const soil = document.getElementById("soil");
    const slope = document.getElementById("slope");
    const history = document.getElementById("history");

    const rainfallValue = document.getElementById("rainfallValue");
    const soilValue = document.getElementById("soilValue");
    const slopeValue = document.getElementById("slopeValue");
    const historyValue = document.getElementById("historyValue");

    const riskScore = document.getElementById("riskScore");
    const riskLevel = document.getElementById("riskLevel");

    const rainFactor = document.getElementById("rainFactor");
    const soilFactor = document.getElementById("soilFactor");
    const slopeFactor = document.getElementById("slopeFactor");
    const historyFactor = document.getElementById("historyFactor");

    const rainBar = document.getElementById("rainBar");
    const soilBar = document.getElementById("soilBar");
    const slopeBar = document.getElementById("slopeBar");
    const historyBar = document.getElementById("historyBar");

    const explanation =
        document.getElementById("scenarioExplanation");

    function calculateScenario() {

        const rain = Number(rainfall.value);
        const moisture = Number(soil.value);
        const terrain = Number(slope.value);
        const historical = Number(history.value);

        /*
         * Normalize rainfall.
         * 200mm+ represents extreme scenario conditions.
         */
        const rainfallRisk =
            Math.min(rain / 200, 1) * 100;

        const score =
            (
                rainfallRisk * 0.35 +
                moisture * 0.25 +
                terrain * 0.25 +
                historical * 0.15
            );

        return {
            score: Math.round(score),
            rainfallRisk: Math.round(rainfallRisk),
            moisture,
            terrain,
            historical
        };
    }

    function getRisk(score) {

        if (score >= 80) {
            return {
                level: "CRITICAL",
                className: "risk-critical"
            };
        }

        if (score >= 60) {
            return {
                level: "HIGH",
                className: "risk-high"
            };
        }

        if (score >= 35) {
            return {
                level: "MODERATE",
                className: "risk-moderate"
            };
        }

        return {
            level: "LOW",
            className: "risk-low"
        };
    }

    function render() {

        rainfallValue.textContent = rainfall.value;
        soilValue.textContent = soil.value;
        slopeValue.textContent = slope.value;
        historyValue.textContent = history.value;

        const result = calculateScenario();
        const risk = getRisk(result.score);

        riskScore.textContent = result.score;
        riskLevel.textContent = risk.level;

        riskLevel.className =
            "risk-level " + risk.className;

        rainFactor.textContent =
            result.rainfallRisk + "%";

        soilFactor.textContent =
            result.moisture + "%";

        slopeFactor.textContent =
            result.terrain + "%";

        historyFactor.textContent =
            result.historical + "%";

        rainBar.style.width =
            result.rainfallRisk + "%";

        soilBar.style.width =
            result.moisture + "%";

        slopeBar.style.width =
            result.terrain + "%";

        historyBar.style.width =
            result.historical + "%";

        if (result.score >= 80) {

            explanation.textContent =
                "Critical scenario. Extreme environmental loading " +
                "combined with terrain susceptibility indicates a " +
                "substantial escalation in landslide risk. Immediate " +
                "early-warning review is recommended.";

        } else if (result.score >= 60) {

            explanation.textContent =
                "High-risk scenario. Environmental conditions are " +
                "sufficiently elevated to require enhanced monitoring " +
                "and preparedness.";

        } else if (result.score >= 35) {

            explanation.textContent =
                "Moderate scenario. Conditions show meaningful " +
                "susceptibility, but the projected risk remains below " +
                "the high-risk threshold.";

        } else {

            explanation.textContent =
                "Low-risk scenario. Current simulated conditions " +
                "produce limited landslide risk.";

        }
    }

    [
        rainfall,
        soil,
        slope,
        history
    ].forEach(input => {
        input.addEventListener("input", render);
    });

    document
        .getElementById("runSimulation")
        .addEventListener("click", render);

    document
        .getElementById("resetSimulation")
        .addEventListener("click", () => {

            rainfall.value = 80;
            soil.value = 65;
            slope.value = 60;
            history.value = 40;

            render();
        });

    render();

})();
