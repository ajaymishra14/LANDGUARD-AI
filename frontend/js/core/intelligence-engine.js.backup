/*
 * LANDGUARD AI
 * Explainable Intelligence Engine
 */

window.LANDGUARD = window.LANDGUARD || {};

LANDGUARD.Intelligence = {

    analyze(region) {

        if (!region) return null;

        const rainfall = Number(region.rainfall);
        const soil = Number(region.soilMoisture);
        const slope = Number(region.slope);
        const risk = Number(region.risk);

        const factors = [];

        /* Rainfall contribution */

        if (rainfall >= 150) {

            factors.push({
                name: "Extreme rainfall",
                value: rainfall + " mm",
                severity: "critical",
                weight: 35
            });

        } else if (rainfall >= 100) {

            factors.push({
                name: "Elevated rainfall",
                value: rainfall + " mm",
                severity: "high",
                weight: 25
            });

        } else {

            factors.push({
                name: "Rainfall",
                value: rainfall + " mm",
                severity: "normal",
                weight: 12
            });

        }


        /* Soil contribution */

        if (soil >= 80) {

            factors.push({
                name: "Critical soil saturation",
                value: soil + "%",
                severity: "critical",
                weight: 30
            });

        } else if (soil >= 70) {

            factors.push({
                name: "High soil moisture",
                value: soil + "%",
                severity: "high",
                weight: 22
            });

        } else {

            factors.push({
                name: "Soil moisture",
                value: soil + "%",
                severity: "normal",
                weight: 12
            });

        }


        /* Terrain contribution */

        if (slope >= 35) {

            factors.push({
                name: "Steep terrain",
                value: slope + "°",
                severity: "critical",
                weight: 20
            });

        } else if (slope >= 25) {

            factors.push({
                name: "Moderate terrain slope",
                value: slope + "°",
                severity: "high",
                weight: 14
            });

        } else {

            factors.push({
                name: "Lower terrain slope",
                value: slope + "°",
                severity: "normal",
                weight: 8
            });

        }


        /* Risk classification */

        let level = "LOW";

        if (risk >= 85) {
            level = "CRITICAL";
        } else if (risk >= 70) {
            level = "HIGH";
        } else if (risk >= 40) {
            level = "MODERATE";
        }


        /* Confidence */

        const confidence =
            Math.min(
                97,
                Math.max(
                    70,
                    Math.round(
                        70 +
                        soil * 0.08 +
                        Math.min(
                            rainfall / 20,
                            8
                        )
                    )
                )
            );


        /* Recommendation */

        let recommendation;

        if (risk >= 85) {

            recommendation =
                "Immediate field assessment and continuous monitoring recommended.";

        } else if (risk >= 70) {

            recommendation =
                "Maintain priority monitoring and prepare local response resources.";

        } else if (risk >= 40) {

            recommendation =
                "Continue preventive monitoring and track environmental changes.";

        } else {

            recommendation =
                "Maintain routine monitoring.";

        }


        /* Explanation */

        const dominant =
            [...factors]
                .sort(
                    (a, b) =>
                        b.weight - a.weight
                )
                .slice(0, 2);


        const explanation =
            dominant
                .map(
                    factor =>
                        `${factor.name} (${factor.value})`
                )
                .join(" and ") +
            " are the dominant environmental contributors to the current assessment.";


        return {

            region: region.name,

            risk,

            level,

            confidence,

            factors,

            dominant,

            explanation,

            recommendation,

            trend: region.trend

        };

    },


    analyzeAll() {

        return LANDGUARD
            .getRegions()
            .map(
                region =>
                    this.analyze(region)
            );

    }

};


/* Initialize */

LANDGUARD.state.intelligence =
    LANDGUARD.Intelligence.analyzeAll();


console.log(
    "LANDGUARD INTELLIGENCE ENGINE READY"
);

console.log(
    "Intelligence assessments:",
    LANDGUARD.state.intelligence.length
);
