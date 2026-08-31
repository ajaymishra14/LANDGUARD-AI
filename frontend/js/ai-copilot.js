(function () {
    "use strict";

    const chat = document.getElementById("chatWindow");
    const form = document.getElementById("copilotForm");
    const input = document.getElementById("copilotInput");
    const context = document.getElementById("contextPanel");

    function getState() {
        const lg = window.LANDGUARD || {};
        const state = lg.state || {};

        const regions = state.regions || [];
        const alerts = state.alerts || [];
        const predictions = state.predictions || [];

        const sensor = lg.sensorNetwork || {};

        let highestRisk = null;

        if (regions.length) {
            highestRisk = regions.reduce((a, b) => {
                return Number(a.riskScore || 0) >
                       Number(b.riskScore || 0)
                    ? a
                    : b;
            });
        }

        return {
            regions,
            alerts,
            predictions,
            sensor,
            highestRisk
        };
    }

    function addMessage(text, type) {
        const item = document.createElement("div");

        item.className = "message " + type;

        item.innerHTML = `
            <span class="message-label">
                ${type === "ai" ? "LANDGUARD AI" : "OPERATOR"}
            </span>
            <div>${text}</div>
        `;

        chat.appendChild(item);
        chat.scrollTop = chat.scrollHeight;
    }

    function currentRisk(data) {
        if (!data.highestRisk) {
            return "The risk engine has not provided regional risk data yet.";
        }

        const region = data.highestRisk;

        return `
            Highest current regional risk is <strong>
            ${region.name || region.id || "Unknown region"}
            </strong> with a risk score of
            <strong>${region.riskScore ?? "N/A"}</strong>.
        `;
    }

    function alertSummary(data) {
        const alerts = data.alerts;

        if (!alerts.length) {
            return "No active alerts are currently available in the LANDGUARD intelligence state.";
        }

        const critical = alerts.filter(a =>
            String(
                a.level ||
                a.severity ||
                a.riskLevel ||
                ""
            ).toLowerCase().includes("critical")
        ).length;

        return `
            LANDGUARD currently has
            <strong>${alerts.length}</strong> active alert records,
            including approximately
            <strong>${critical}</strong> critical-level alerts.
        `;
    }

    function sensorSummary(data) {
        const s = data.sensor;

        if (!s.sensors) {
            return "Sensor Network data is not available yet.";
        }

        return `
            The sensor network contains
            <strong>${s.sensors.length}</strong> active sensors.
            Network health is
            <strong>${s.networkHealth ?? "N/A"}%</strong>.
            There are
            <strong>${s.criticalSignals ?? 0}</strong> critical
            and <strong>${s.watchSignals ?? 0}</strong> watch signals.
        `;
    }

    function recommendedAction(data) {
        const critical =
            Number(data.sensor.criticalSignals || 0);

        if (critical > 0) {
            return `
                <strong>Priority: immediate operator review.</strong><br>
                Validate the affected sensors, correlate their readings
                with rainfall and terrain conditions, and review the
                evacuation/response workflow for exposed locations.
            `;
        }

        if (data.alerts.length > 0) {
            return `
                <strong>Priority: enhanced monitoring.</strong><br>
                Review active alerts and correlate environmental,
                satellite and sensor intelligence before escalating.
            `;
        }

        return `
            No immediate critical sensor signal is available.
            Continue continuous monitoring and reassess if rainfall,
            soil moisture or ground movement increases.
        `;
    }

    function answer(question) {
        const q = question.toLowerCase();
        const data = getState();

        if (
            q.includes("risk") ||
            q.includes("danger") ||
            q.includes("threat")
        ) {
            return currentRisk(data);
        }

        if (
            q.includes("alert") ||
            q.includes("warning")
        ) {
            return alertSummary(data);
        }

        if (
            q.includes("sensor") ||
            q.includes("telemetry") ||
            q.includes("soil")
        ) {
            return sensorSummary(data);
        }

        if (
            q.includes("action") ||
            q.includes("do now") ||
            q.includes("operator") ||
            q.includes("recommend")
        ) {
            return recommendedAction(data);
        }

        if (
            q.includes("satellite") ||
            q.includes("terrain")
        ) {
            return `
                LANDGUARD is designed to correlate satellite,
                terrain, environmental and sensor intelligence.
                Use the corresponding intelligence modules to inspect
                the underlying evidence before making an operational decision.
            `;
        }

        return `
            I can analyze <strong>risk</strong>,
            <strong>alerts</strong>,
            <strong>sensor telemetry</strong>,
            <strong>terrain/satellite intelligence</strong>,
            and <strong>recommended operational actions</strong>.
        `;
    }

    function renderContext() {
        const data = getState();

        context.innerHTML = `
            <div class="context-item">
                <span>Regions</span>
                <strong>${data.regions.length}</strong>
            </div>

            <div class="context-item">
                <span>Alerts</span>
                <strong>${data.alerts.length}</strong>
            </div>

            <div class="context-item">
                <span>Predictions</span>
                <strong>${data.predictions.length}</strong>
            </div>

            <div class="context-item">
                <span>Sensor Health</span>
                <strong>
                    ${data.sensor.networkHealth ?? "N/A"}%
                </strong>
            </div>
        `;
    }

    function ask(question) {
        const clean = question.trim();

        if (!clean) return;

        addMessage(clean, "user");

        setTimeout(() => {
            addMessage(answer(clean), "ai");
            renderContext();
        }, 150);
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        ask(input.value);
        input.value = "";
        input.focus();
    });

    document.querySelectorAll("[data-question]")
        .forEach(button => {
            button.addEventListener("click", () => {
                ask(button.dataset.question);
            });
        });

    renderContext();

    addMessage(
        "LANDGUARD AI Copilot is online. I am connected to the current intelligence state. Ask me about risk, alerts, sensors or recommended actions.",
        "ai"
    );

    window.LANDGUARD =
        window.LANDGUARD || {};

    LANDGUARD.Copilot = {
        ask,
        answer,
        getState
    };

    console.log("LANDGUARD AI Copilot initialized.");

})();
