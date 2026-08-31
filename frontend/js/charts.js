/*
 * LANDGUARD-AI
 * Shared chart utilities.
 */

window.LANDGUARD = window.LANDGUARD || {};

LANDGUARD.Charts = {

    createBar(container, values, labels, options = {}) {

        const element =
            typeof container === "string"
                ? document.querySelector(container)
                : container;

        if (!element) return null;

        const max =
            Math.max(...values, 1);

        element.innerHTML = "";

        const chart =
            document.createElement("div");

        chart.className =
            "landguard-bar-chart";

        values.forEach((value, index) => {

            const item =
                document.createElement("div");

            item.className =
                "landguard-chart-item";

            const label =
                document.createElement("span");

            label.textContent =
                labels[index] ?? "";

            const bar =
                document.createElement("div");

            bar.className =
                "landguard-chart-bar";

            bar.style.width =
                `${Math.max(2, (value / max) * 100)}%`;

            bar.title =
                `${value}`;

            item.appendChild(label);
            item.appendChild(bar);

            chart.appendChild(item);

        });

        element.appendChild(chart);

        return chart;
    },


    riskColor(score) {

        if (score >= 85)
            return "critical";

        if (score >= 70)
            return "high";

        if (score >= 40)
            return "moderate";

        return "low";
    },


    riskSeries() {

        const regions =
            LANDGUARD.getRegions?.() || [];

        return regions.map(
            region => ({
                label: region.name,
                value: region.risk
            })
        );
    }

};

console.log("LANDGUARD Charts initialized.");
