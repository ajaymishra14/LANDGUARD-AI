(function () {
    "use strict";

    const $ = id => document.getElementById(id);

    function getData() {
        const lg = window.LANDGUARD || {};
        const state = lg.state || {};

        const regions = state.regions || [];
        const alerts = state.alerts || [];
        const predictions = state.predictions || [];
        const sensor = lg.sensorNetwork || {};

        let regionalRisk = 0;

        if (regions.length) {
            regionalRisk =
                regions.reduce(
                    (sum, region) =>
                        sum + Number(
                            region.riskScore || 0
                        ),
                    0
                ) / regions.length;
        }

        const rainfall =
            Number(sensor.averageRainfall || 0);

        const soil =
            Number(sensor.averageSoilMoisture || 0);

        const criticalSensors =
            Number(sensor.criticalSignals || 0);

        const alertPressure =
            Math.min(
                100,
                alerts.length * 8 +
                criticalSensors * 18
            );

        return {
            regionalRisk,
            rainfall,
            soil,
            criticalSensors,
            alertPressure,
            predictions
        };
    }


    function calculate(data) {

        const rainfallScore =
            Math.min(
                100,
                data.rainfall / 100 * 100
            );

        const soilScore =
            Math.min(100, data.soil);

        const sensorScore =
            Math.min(
                100,
                data.criticalSensors * 25 +
                (data.soil > 70 ? 20 : 0)
            );

        const combined =
            data.regionalRisk * .45 +
            rainfallScore * .2 +
            soilScore * .15 +
            sensorScore * .1 +
            data.alertPressure * .1;

        return Math.round(
            Math.max(
                0,
                Math.min(100, combined)
            )
        );
    }


    function level(score) {

        if (score >= 75) {
            return "CRITICAL";
        }

        if (score >= 55) {
            return "HIGH";
        }

        if (score >= 35) {
            return "MODERATE";
        }

        return "LOW";
    }


    function confidence(data) {

        let confidence = 60;

        if (data.regionalRisk > 0) {
            confidence += 10;
        }

        if (data.predictions.length) {
            confidence += 10;
        }

        if (data.criticalSensors > 0) {
            confidence += 10;
        }

        if (data.rainfall > 0) {
            confidence += 5;
        }

        return Math.min(95, confidence);
    }


    function renderBars(data) {

        const items = [
            ["Regional Risk", data.regionalRisk],
            ["Rainfall", Math.min(100, data.rainfall)],
            ["Soil Moisture", data.soil],
            ["Sensor Pressure",
                Math.min(100, data.criticalSensors * 25)],
            ["Alert Pressure", data.alertPressure]
        ];

        $("forecastBars").innerHTML =
            items.map(item => `
                <div class="forecast-row">
                    <span>${item[0]}</span>

                    <div class="bar">
                        <span
                            style="width:${Math.round(
                                item[1]
                            )}%"
                        ></span>
                    </div>

                    <strong>
                        ${Math.round(item[1])}%
                    </strong>
                </div>
            `).join("");
    }


    function renderFactors(data) {

        const factors = [
            [
                "Regional baseline",
                Math.round(data.regionalRisk),
                "Existing regional LANDGUARD risk."
            ],
            [
                "Rainfall pressure",
                Math.min(100, Math.round(data.rainfall)),
                "Recent rainfall contribution."
            ],
            [
                "Soil saturation",
                Math.round(data.soil),
                "Average sensor-derived soil moisture."
            ],
            [
                "Sensor anomalies",
                Math.min(
                    100,
                    data.criticalSensors * 25
                ),
                "Critical telemetry contribution."
            ]
        ];

        $("factorList").innerHTML =
            factors.map(f => `
                <div class="factor">
                    <div class="factor-header">
                        <span>${f[0]}</span>
                        <strong>${f[1]}%</strong>
                    </div>

                    <small>${f[2]}</small>
                </div>
            `).join("");
    }


    function renderProjection(score, conf) {

        const horizons = [
            ["Now", score, conf],
            ["+6 Hours", score + 3, conf - 3],
            ["+12 Hours", score + 6, conf - 5],
            ["+24 Hours", score + 9, conf - 8],
            ["+48 Hours", score + 5, conf - 12]
        ];

        $("forecastTable").innerHTML =
            horizons.map(row => {

                const projected =
                    Math.min(
                        100,
                        Math.max(0, row[1])
                    );

                return `
                    <tr>
                        <td>${row[0]}</td>
                        <td>
                            <strong>
                                ${Math.round(projected)}%
                            </strong>
                        </td>
                        <td>
                            ${level(projected)}
                        </td>
                        <td>
                            ${Math.max(
                                45,
                                Math.round(row[2])
                            )}%
                        </td>
                    </tr>
                `;

            }).join("");
    }


    function renderInputs(data) {

        const inputs = [
            ["Regional intelligence", data.regionalRisk],
            ["Environmental rainfall", data.rainfall],
            ["Soil telemetry", data.soil],
            ["Alert intelligence", data.alertPressure]
        ];

        $("inputSummary").innerHTML =
            inputs.map(item => `
                <div class="forecast-row">
                    <span>${item[0]}</span>

                    <div class="bar">
                        <span
                            style="width:${Math.min(
                                100,
                                Math.round(item[1])
                            )}%"
                        ></span>
                    </div>

                    <strong>
                        ${Math.round(item[1])}%
                    </strong>
                </div>
            `).join("");
    }


    function render() {

        const data = getData();
        const score = calculate(data);
        const riskLevel = level(score);
        const conf = confidence(data);

        $("forecastScore").textContent =
            score + "%";

        $("forecastLevel").textContent =
            riskLevel + " RISK";

        $("forecastLevel").className =
            "forecast-level " +
            (
                riskLevel === "CRITICAL"
                    ? "critical"
                    : riskLevel === "HIGH"
                        ? "watch"
                        : "normal"
            );

        renderBars(data);
        renderFactors(data);
        renderProjection(score, conf);
        renderInputs(data);

        let guidance =
            "Continue continuous monitoring and reassess as new telemetry arrives.";

        if (score >= 75) {
            guidance =
                "Immediate operational review recommended. Correlate sensor anomalies, rainfall and terrain intelligence and activate the appropriate emergency workflow.";
        } else if (score >= 55) {
            guidance =
                "Increase monitoring frequency and review exposed locations, active alerts and sensor thresholds.";
        } else if (score >= 35) {
            guidance =
                "Maintain enhanced monitoring and watch for increasing rainfall, soil saturation or ground movement.";
        }

        $("recommendation").textContent =
            guidance;

        window.LANDGUARD =
            window.LANDGUARD || {};

        LANDGUARD.RiskForecast = {
            score,
            level: riskLevel,
            confidence: conf,
            generatedAt:
                new Date().toISOString()
        };

        console.log(
            "LANDGUARD Risk Forecast:",
            LANDGUARD.RiskForecast
        );
    }


    render();

})();
