/*
 * LANDGUARD AI
 * Unified Frontend Data Layer
 *
 * All dashboard pages consume the same data model.
 */

window.LANDGUARD = window.LANDGUARD || {};

LANDGUARD.version = "1.0.0";


LANDGUARD.state = {

    system: {
        status: "OPERATIONAL",
        lastUpdated: new Date().toISOString()
    },

    regions: [

        {
            id: "east-sikkim",
            name: "East Sikkim",
            state: "Sikkim",
            lat: 27.33,
            lng: 88.61,

            rainfall: 168,
            soilMoisture: 84,
            slope: 38,
            elevation: 1820,

            risk: 92,
            trend: "rising",
            alert: "critical",

            populationExposure: 5200,

            factors: [
                "Extreme rainfall",
                "High soil saturation",
                "Steep terrain"
            ]
        },


        {
            id: "west-kameng",
            name: "West Kameng",
            state: "Arunachal Pradesh",
            lat: 27.20,
            lng: 92.40,

            rainfall: 151,
            soilMoisture: 81,
            slope: 42,
            elevation: 2100,

            risk: 89,
            trend: "rising",
            alert: "critical",

            populationExposure: 4100,

            factors: [
                "Persistent rainfall",
                "High soil saturation",
                "Steep terrain"
            ]
        },


        {
            id: "cherrapunji",
            name: "Cherrapunji",
            state: "Meghalaya",
            lat: 25.27,
            lng: 91.73,

            rainfall: 143,
            soilMoisture: 76,
            slope: 31,
            elevation: 1484,

            risk: 78,
            trend: "rising",
            alert: "high",

            populationExposure: 1800,

            factors: [
                "Abnormal precipitation",
                "Increasing ground moisture"
            ]
        },


        {
            id: "aizawl",
            name: "Aizawl",
            state: "Mizoram",
            lat: 23.73,
            lng: 92.72,

            rainfall: 126,
            soilMoisture: 73,
            slope: 34,
            elevation: 1132,

            risk: 74,
            trend: "stable",
            alert: "high",

            populationExposure: 1700,

            factors: [
                "Elevated soil moisture",
                "Above-baseline rainfall"
            ]
        },


        {
            id: "imphal",
            name: "Imphal",
            state: "Manipur",
            lat: 24.82,
            lng: 93.94,

            rainfall: 91,
            soilMoisture: 64,
            slope: 19,
            elevation: 786,

            risk: 57,
            trend: "stable",
            alert: "moderate",

            populationExposure: 900,

            factors: [
                "Moderate rainfall",
                "Moderate terrain susceptibility"
            ]
        },


        {
            id: "gangtok",
            name: "Gangtok",
            state: "Sikkim",
            lat: 27.33,
            lng: 88.61,

            rainfall: 61,
            soilMoisture: 42,
            slope: 18,
            elevation: 1650,

            risk: 32,
            trend: "falling",
            alert: "low",

            populationExposure: 300,

            factors: [
                "Low rainfall",
                "Lower soil saturation"
            ]
        }

    ],


    alerts: [],

    predictions: [],

    history: []
};


/* =========================================
   RISK ENGINE
   ========================================= */

LANDGUARD.calculateRisk = function(data) {

    const rainfallScore =
        Math.min(data.rainfall / 180, 1) * 35;

    const soilScore =
        Math.min(data.soilMoisture / 100, 1) * 30;

    const slopeScore =
        Math.min(data.slope / 50, 1) * 20;

    const elevationScore =
        Math.min(data.elevation / 3000, 1) * 15;


    const score =
        rainfallScore +
        soilScore +
        slopeScore +
        elevationScore;


    return Math.round(
        Math.min(score, 100)
    );
};


/* =========================================
   CLASSIFICATION
   ========================================= */

LANDGUARD.getRiskLevel = function(score) {

    if (score >= 85)
        return "critical";

    if (score >= 70)
        return "high";

    if (score >= 40)
        return "moderate";

    return "low";
};


/* =========================================
   REGION ACCESS
   ========================================= */

LANDGUARD.getRegion = function(id) {

    return LANDGUARD.state.regions.find(
        region => region.id === id
    );

};


LANDGUARD.getRegions = function() {

    return LANDGUARD.state.regions;

};


/* =========================================
   ALERT GENERATION
   ========================================= */

LANDGUARD.generateAlerts = function() {

    LANDGUARD.state.alerts =
        LANDGUARD.state.regions
            .filter(region => region.risk >= 70)
            .map(region => ({

                id:
                    `alert-${region.id}`,

                region:
                    region.name,

                level:
                    LANDGUARD.getRiskLevel(
                        region.risk
                    ),

                risk:
                    region.risk,

                rainfall:
                    region.rainfall,

                soilMoisture:
                    region.soilMoisture,

                createdAt:
                    new Date().toISOString(),

                acknowledged:
                    false

            }));


    return LANDGUARD.state.alerts;

};


/* =========================================
   PREDICTIONS
   ========================================= */

LANDGUARD.generatePredictions = function() {

    LANDGUARD.state.predictions =
        LANDGUARD.state.regions.map(
            region => ({

                regionId:
                    region.id,

                region:
                    region.name,

                probability:
                    Math.round(
                        region.risk * 0.91
                    ),

                risk:
                    region.risk,

                trend:
                    region.trend,

                confidence:
                    Math.min(
                        96,
                        72 + Math.round(
                            region.soilMoisture / 10
                        )
                    )

            })
        );


    return LANDGUARD.state.predictions;

};


/* =========================================
   STATISTICS
   ========================================= */

LANDGUARD.getStatistics = function() {

    const regions =
        LANDGUARD.state.regions;


    const critical =
        regions.filter(
            r => r.risk >= 85
        ).length;


    const high =
        regions.filter(
            r => r.risk >= 70 && r.risk < 85
        ).length;


    const moderate =
        regions.filter(
            r => r.risk >= 40 && r.risk < 70
        ).length;


    const low =
        regions.filter(
            r => r.risk < 40
        ).length;


    const exposure =
        regions.reduce(
            (total, region) =>
                total + region.populationExposure,
            0
        );


    const averageRisk =
        regions.reduce(
            (total, region) =>
                total + region.risk,
            0
        ) / regions.length;


    return {

        totalZones: regions.length,

        critical,
        high,
        moderate,
        low,

        exposedPopulation: exposure,

        averageRisk:
            Math.round(averageRisk)

    };

};


/* =========================================
   UPDATE STATE
   ========================================= */

LANDGUARD.refresh = function() {

    LANDGUARD.state.system.lastUpdated =
        new Date().toISOString();

    LANDGUARD.generateAlerts();

    LANDGUARD.generatePredictions();

    return LANDGUARD.state;

};


/* =========================================
   INITIALIZE
   ========================================= */

LANDGUARD.refresh();

console.log(
    "LANDGUARD DATA ENGINE:",
    LANDGUARD.version
);

console.log(
    "Zones:",
    LANDGUARD.state.regions.length
);

console.log(
    "Alerts:",
    LANDGUARD.state.alerts.length
);
