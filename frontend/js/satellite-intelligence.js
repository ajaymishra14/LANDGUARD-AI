(function () {
    "use strict";

    const $ = id => document.getElementById(id);

    const regionSelect = $("regionSelect");
    const analysisType = $("analysisType");

    const scoreEl = $("satelliteScore");
    const statusEl = $("satelliteStatus");

    const surfaceEl = $("surfaceChange");
    const vegetationEl = $("vegetationSignal");
    const moistureEl = $("moistureSignal");
    const terrainEl = $("terrainSignal");

    const changeEl = $("changeDetection");
    const confidenceEl = $("confidence");
    const correlationEl = $("riskCorrelation");
    const priorityEl = $("priorityZones");

    const changeList = $("changeList");
    const correlationText = $("correlationText");

    if (!scoreEl) return;


    const regionProfiles = {
        arunachal: {
            name: "Arunachal Pradesh",
            surface: 72,
            vegetation: 61,
            moisture: 78,
            terrain: 69,
            zones: 7
        },

        assam: {
            name: "Assam",
            surface: 49,
            vegetation: 57,
            moisture: 73,
            terrain: 42,
            zones: 4
        },

        manipur: {
            name: "Manipur",
            surface: 64,
            vegetation: 55,
            moisture: 68,
            terrain: 63,
            zones: 6
        },

        meghalaya: {
            name: "Meghalaya",
            surface: 58,
            vegetation: 64,
            moisture: 81,
            terrain: 56,
            zones: 5
        },

        mizoram: {
            name: "Mizoram",
            surface: 67,
            vegetation: 52,
            moisture: 76,
            terrain: 71,
            zones: 8
        },

        nagaland: {
            name: "Nagaland",
            surface: 62,
            vegetation: 58,
            moisture: 69,
            terrain: 66,
            zones: 6
        },

        tripura: {
            name: "Tripura",
            surface: 44,
            vegetation: 62,
            moisture: 67,
            terrain: 39,
            zones: 3
        },

        sikkim: {
            name: "Sikkim",
            surface: 74,
            vegetation: 54,
            moisture: 79,
            terrain: 77,
            zones: 9
        }
    };


    function calculate(profile) {

        const score = Math.round(
            profile.surface * .30 +
            (100 - profile.vegetation) * .10 +
            profile.moisture * .25 +
            profile.terrain * .35
        );

        const confidence = Math.round(
            78 +
            Math.abs(profile.terrain - profile.moisture) / 5
        );

        const correlation = Math.round(
            score * .72 +
            profile.moisture * .18 +
            profile.terrain * .10
        );

        return {
            score: Math.min(100, score),
            confidence: Math.min(99, confidence),
            correlation: Math.min(100, correlation)
        };
    }


    function getStatus(score) {

        if (score >= 70) {
            return {
                text: "HIGH RISK SIGNAL",
                className: "high"
            };
        }

        if (score >= 50) {
            return {
                text: "WATCH",
                className: "watch"
            };
        }

        return {
            text: "STABLE",
            className: "stable"
        };
    }


    function renderChanges(profile, result) {

        const changes = [];

        if (profile.surface >= 65) {
            changes.push([
                "Surface disturbance detected",
                "Satellite observations indicate elevated surface-change activity."
            ]);
        } else {
            changes.push([
                "Moderate surface variation",
                "No major high-confidence surface disturbance detected."
            ]);
        }

        if (profile.moisture >= 70) {
            changes.push([
                "Elevated moisture signature",
                "Moisture conditions may increase slope instability when combined with terrain factors."
            ]);
        }

        if (profile.terrain >= 65) {
            changes.push([
                "Terrain disturbance signal",
                "Steep or disturbed terrain indicators require additional monitoring."
            ]);
        }

        changes.push([
            "Risk correlation",
            `Satellite indicators correlate at ${result.correlation}% with LANDGUARD risk intelligence.`
        ]);

        changeList.innerHTML = changes.map(item => `
            <div class="change">
                <strong>${item[0]}</strong>
                <span>${item[1]}</span>
            </div>
        `).join("");
    }


    function render() {

        const profile =
            regionProfiles[regionSelect.value];

        const result =
            calculate(profile);

        const status =
            getStatus(result.score);

        scoreEl.textContent =
            result.score;

        statusEl.textContent =
            status.text;

        statusEl.className =
            "status " + status.className;

        surfaceEl.textContent =
            profile.surface + "%";

        vegetationEl.textContent =
            profile.vegetation + "%";

        moistureEl.textContent =
            profile.moisture + "%";

        terrainEl.textContent =
            profile.terrain + "%";

        changeEl.textContent =
            profile.surface >= 65 ? "DETECTED" : "MODERATE";

        confidenceEl.textContent =
            result.confidence + "%";

        correlationEl.textContent =
            result.correlation + "%";

        priorityEl.textContent =
            profile.zones;

        correlationText.textContent =
            `${profile.name} satellite indicators have been correlated with LANDGUARD environmental and terrain intelligence. Current satellite-derived risk signal: ${result.score}/100.`;

        renderChanges(profile, result);


        window.LANDGUARD =
            window.LANDGUARD || {};

        window.LANDGUARD.satelliteIntelligence = {
            region: profile.name,
            analysis: analysisType.value,
            score: result.score,
            confidence: result.confidence,
            correlation: result.correlation,
            surfaceChange: profile.surface,
            vegetationSignal: profile.vegetation,
            moistureSignal: profile.moisture,
            terrainSignal: profile.terrain,
            priorityZones: profile.zones,
            generatedAt: new Date().toISOString()
        };

        console.log(
            "LANDGUARD Satellite Intelligence:",
            window.LANDGUARD.satelliteIntelligence
        );
    }


    regionSelect.addEventListener("change", render);
    analysisType.addEventListener("change", render);

    render();

})();
