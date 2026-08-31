(function () {
    "use strict";

    const $ = id => document.getElementById(id);

    function getData() {

        const lg = window.LANDGUARD || {};
        const state = lg.state || {};

        const regions = state.regions || [];
        const alerts = state.alerts || [];
        const predictions = state.predictions || [];

        const sensor =
            lg.sensorNetwork || {};

        const forecast =
            lg.RiskForecast || {};

        let highestRisk = null;

        if (regions.length) {
            highestRisk = regions.reduce(
                (a, b) =>
                    Number(a.riskScore || 0) >
                    Number(b.riskScore || 0)
                        ? a
                        : b
            );
        }

        return {
            regions,
            alerts,
            predictions,
            sensor,
            forecast,
            highestRisk
        };
    }


    function reportId() {

        const now = new Date();

        return "LG-SIT-" +
            now.getFullYear() +
            String(
                now.getMonth() + 1
            ).padStart(2, "0") +
            String(
                now.getDate()
            ).padStart(2, "0") +
            "-" +
            String(
                now.getHours()
            ).padStart(2, "0") +
            String(
                now.getMinutes()
            ).padStart(2, "0");
    }


    function determineRisk(data) {

        if (data.forecast.score != null) {
            return Number(data.forecast.score);
        }

        if (data.highestRisk) {
            return Number(
                data.highestRisk.riskScore || 0
            );
        }

        return 0;
    }


    function riskLevel(score) {

        if (score >= 75) return "CRITICAL";
        if (score >= 55) return "HIGH";
        if (score >= 35) return "MODERATE";

        return "LOW";
    }


    function render() {

        const data = getData();

        const score =
            determineRisk(data);

        const level =
            riskLevel(score);

        const generated =
            new Date();

        $("reportId").textContent =
            reportId();

        $("generatedAt").textContent =
            generated.toLocaleString();

        $("riskScore").textContent =
            Math.round(score) + "%";

        $("alertCount").textContent =
            data.alerts.length;

        $("sensorHealth").textContent =
            data.sensor.networkHealth != null
                ? data.sensor.networkHealth + "%"
                : "N/A";

        $("severity").textContent =
            level;

        $("severity").className =
            "severity " +
            (
                level === "CRITICAL"
                    ? "critical"
                    : level === "HIGH"
                        ? "watch"
                        : "normal"
            );


        const regionText =
            data.highestRisk
                ? `${data.highestRisk.name || data.highestRisk.id || "highest-risk region"} currently represents the highest regional risk signal.`
                : "Regional risk information is currently limited.";

        $("summary").textContent =
            `LANDGUARD currently assesses the operational environment at ${level} risk with a composite score of ${Math.round(score)}%. ${regionText} The system is correlating regional, environmental, sensor and predictive intelligence.`;


        $("environment").textContent =
            `Average monitored rainfall is approximately ${data.sensor.averageRainfall ?? "N/A"} mm/hr and average soil moisture is approximately ${data.sensor.averageSoilMoisture ?? "N/A"}%. The sensor network reports ${data.sensor.criticalSignals ?? 0} critical and ${data.sensor.watchSignals ?? 0} watch-level signals.`;


        const forecastLevel =
            data.forecast.level ||
            level;

        const confidence =
            data.forecast.confidence != null
                ? data.forecast.confidence + "%"
                : "N/A";

        $("forecast").textContent =
            `The current forecast engine classifies the outlook as ${forecastLevel} risk with an estimated confidence of ${confidence}. Forecast values should be reassessed whenever new sensor, rainfall, terrain or satellite observations arrive.`;


        const actions = [];

        if (level === "CRITICAL") {

            actions.push(
                [
                    "Immediate operator review",
                    "Validate critical signals and inspect affected locations."
                ],
                [
                    "Correlate intelligence",
                    "Compare sensor, rainfall, terrain and satellite evidence."
                ],
                [
                    "Review evacuation readiness",
                    "Prepare the appropriate response workflow for exposed populations."
                ]
            );

        } else if (level === "HIGH") {

            actions.push(
                [
                    "Increase monitoring",
                    "Shorten monitoring intervals and review active alerts."
                ],
                [
                    "Inspect exposed locations",
                    "Prioritize regions with elevated risk and abnormal telemetry."
                ],
                [
                    "Prepare response",
                    "Verify communication and evacuation readiness."
                ]
            );

        } else {

            actions.push(
                [
                    "Continue monitoring",
                    "Maintain continuous environmental and sensor observation."
                ],
                [
                    "Watch thresholds",
                    "Escalate if rainfall, soil moisture or ground movement increases."
                ]
            );
        }


        $("actions").innerHTML =
            actions.map(action => `
                <div class="action">
                    <strong>${action[0]}</strong>
                    <span>${action[1]}</span>
                </div>
            `).join("");


        const sources = [
            ["Regional Intelligence", data.regions.length],
            ["Alert Intelligence", data.alerts.length],
            ["Prediction Engine", data.predictions.length],
            ["Sensor Network", data.sensor.sensors
                ? data.sensor.sensors.length
                : 0],
            ["Risk Forecast", data.forecast.score != null
                ? "ACTIVE"
                : "LIMITED"]
        ];

        $("sources").innerHTML =
            sources.map(source => `
                <div class="action">
                    <strong>${source[0]}</strong>
                    <span>${source[1]}</span>
                </div>
            `).join("");


        window.LANDGUARD =
            window.LANDGUARD || {};

        LANDGUARD.SituationReport = {
            id: $("reportId").textContent,
            riskScore: score,
            level,
            generatedAt:
                generated.toISOString(),
            summary:
                $("summary").textContent
        };

        console.log(
            "LANDGUARD Situation Report:",
            LANDGUARD.SituationReport
        );
    }


    $("refreshReport")
        ?.addEventListener(
            "click",
            render
        );

    $("printReport")
        ?.addEventListener(
            "click",
            () => window.print()
        );


    $("copyReport")
        ?.addEventListener(
            "click",
            async () => {

                const data =
                    window.LANDGUARD
                        ?.SituationReport;

                if (!data) return;

                const text =
                    `LANDGUARD-AI Situation Report\n\n` +
                    `Report: ${data.id}\n` +
                    `Risk: ${data.level} (${Math.round(data.riskScore)}%)\n` +
                    `Generated: ${data.generatedAt}\n\n` +
                    data.summary;

                try {
                    await navigator.clipboard.writeText(text);

                    $("copyReport").textContent =
                        "✓ Copied";

                    setTimeout(() => {
                        $("copyReport").textContent =
                            "⧉ Copy Summary";
                    }, 1500);

                } catch {
                    console.warn(
                        "Clipboard access unavailable."
                    );
                }
            }
        );


    render();

})();
