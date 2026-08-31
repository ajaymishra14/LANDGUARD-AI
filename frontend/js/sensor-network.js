(function () {
    "use strict";

    const $ = id => document.getElementById(id);

    const sensors = [
        {
            id: "RAIN-01",
            type: "Rainfall",
            location: "Arunachal Sector A",
            value: 86,
            unit: "mm/hr",
            threshold: 70
        },
        {
            id: "SOIL-04",
            type: "Soil Moisture",
            location: "Meghalaya Sector B",
            value: 79,
            unit: "%",
            threshold: 75
        },
        {
            id: "GROUND-07",
            type: "Ground Movement",
            location: "Sikkim Ridge",
            value: 6.4,
            unit: "mm/day",
            threshold: 8
        },
        {
            id: "RAIN-12",
            type: "Rainfall",
            location: "Mizoram Sector C",
            value: 54,
            unit: "mm/hr",
            threshold: 70
        },
        {
            id: "SOIL-15",
            type: "Soil Moisture",
            location: "Manipur Sector A",
            value: 68,
            unit: "%",
            threshold: 75
        },
        {
            id: "GROUND-19",
            type: "Ground Movement",
            location: "Nagaland Ridge",
            value: 8.7,
            unit: "mm/day",
            threshold: 8
        }
    ];


    const table = $("sensorTable");
    const scoreEl = $("networkScore");
    const statusEl = $("networkStatus");

    const activeEl = $("activeSensors");
    const alertsEl = $("sensorAlerts");
    const rainfallEl = $("rainfall");
    const moistureEl = $("soilMoisture");

    const signalList = $("signalList");
    const thresholdList = $("thresholdList");
    const correlationText = $("correlationText");


    function getSensorStatus(sensor) {

        const ratio =
            sensor.value / sensor.threshold;

        if (
            sensor.type === "Ground Movement"
        ) {
            if (sensor.value >= sensor.threshold) {
                return "CRITICAL";
            }

            if (ratio >= .75) {
                return "WATCH";
            }

            return "NORMAL";
        }

        if (ratio >= 1) {
            return "CRITICAL";
        }

        if (ratio >= .85) {
            return "WATCH";
        }

        return "NORMAL";
    }


    function calculateNetwork() {

        const statuses =
            sensors.map(getSensorStatus);

        const critical =
            statuses.filter(
                x => x === "CRITICAL"
            ).length;

        const watch =
            statuses.filter(
                x => x === "WATCH"
            ).length;

        const health =
            Math.round(
                100 -
                critical * 15 -
                watch * 5
            );

        const rainfall =
            sensors
                .filter(
                    s => s.type === "Rainfall"
                )
                .reduce(
                    (sum, s) => sum + s.value,
                    0
                ) /
                sensors.filter(
                    s => s.type === "Rainfall"
                ).length;

        const moisture =
            sensors
                .filter(
                    s => s.type === "Soil Moisture"
                )
                .reduce(
                    (sum, s) => sum + s.value,
                    0
                ) /
                sensors.filter(
                    s => s.type === "Soil Moisture"
                ).length;

        return {
            critical,
            watch,
            health: Math.max(
                0,
                Math.min(100, health)
            ),
            rainfall: Math.round(rainfall),
            moisture: Math.round(moisture)
        };
    }


    function renderTable() {

        table.innerHTML =
            sensors.map(sensor => {

                const status =
                    getSensorStatus(sensor);

                return `
                    <tr>
                        <td>
                            <strong>${sensor.id}</strong>
                            <br>
                            <small>${sensor.type}</small>
                        </td>

                        <td>${sensor.location}</td>

                        <td>
                            <strong>
                                ${sensor.value}
                                ${sensor.unit}
                            </strong>
                        </td>

                        <td>
                            <span
                                class="sensor-status"
                            >
                                <span
                                    class="sensor-dot"
                                ></span>
                                ${status}
                            </span>
                        </td>
                    </tr>
                `;

            }).join("");
    }


    function renderSignals(network) {

        const signals = [];

        if (network.rainfall >= 70) {
            signals.push([
                "Heavy rainfall signal",
                "Rainfall telemetry has crossed the operational monitoring threshold."
            ]);
        }

        if (network.moisture >= 75) {
            signals.push([
                "Elevated soil moisture",
                "High soil saturation may reduce slope stability."
            ]);
        }

        if (network.critical > 0) {
            signals.push([
                "Threshold breach detected",
                `${network.critical} sensor(s) currently require immediate review.`
            ]);
        }

        if (!signals.length) {
            signals.push([
                "Network stable",
                "No significant threshold breaches detected."
            ]);
        }

        signals.push([
            "Cross-system correlation",
            "Telemetry is available for correlation with LANDGUARD satellite and terrain intelligence."
        ]);

        signalList.innerHTML =
            signals.map(signal => `
                <div class="signal">
                    <strong>${signal[0]}</strong>
                    <span>${signal[1]}</span>
                </div>
            `).join("");
    }


    function renderThresholds() {

        thresholdList.innerHTML =
            sensors.map(sensor => {

                const status =
                    getSensorStatus(sensor);

                return `
                    <div class="threshold-row">
                        <div>
                            <strong>${sensor.id}</strong>
                            <br>
                            <small>
                                Threshold:
                                ${sensor.threshold}
                                ${sensor.unit}
                            </small>
                        </div>

                        <strong>${status}</strong>
                    </div>
                `;

            }).join("");
    }


    function render() {

        const network =
            calculateNetwork();

        let statusText =
            "NORMAL";

        let statusClass =
            "normal";

        if (network.critical > 0) {
            statusText = "CRITICAL SIGNAL";
            statusClass = "critical";
        } else if (network.watch > 0) {
            statusText = "MONITOR";
            statusClass = "watch";
        }

        scoreEl.textContent =
            network.health + "%";

        statusEl.textContent =
            statusText;

        statusEl.className =
            "network-status " +
            statusClass;

        activeEl.textContent =
            sensors.length;

        alertsEl.textContent =
            network.critical +
            network.watch;

        rainfallEl.textContent =
            network.rainfall + " mm/hr";

        moistureEl.textContent =
            network.moisture + "%";

        renderTable();
        renderSignals(network);
        renderThresholds();

        correlationText.textContent =
            `The sensor network currently reports ${network.critical} critical and ${network.watch} watch-level signals. These observations can be correlated with LANDGUARD satellite, terrain and risk intelligence.`;

        window.LANDGUARD =
            window.LANDGUARD || {};

        window.LANDGUARD.sensorNetwork = {
            sensors,
            networkHealth: network.health,
            criticalSignals: network.critical,
            watchSignals: network.watch,
            averageRainfall: network.rainfall,
            averageSoilMoisture: network.moisture,
            generatedAt:
                new Date().toISOString()
        };

        console.log(
            "LANDGUARD Sensor Network:",
            window.LANDGUARD.sensorNetwork
        );
    }


    render();

})();
