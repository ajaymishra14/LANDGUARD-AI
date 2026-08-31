/*
 * LANDGUARD-AI
 * Global Configuration
 */

window.LANDGUARD_CONFIG = {

    appName: "LANDGUARD-AI",

    version: "1.0.0",

    environment:
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1"
            ? "development"
            : "production",

    api: {

        /*
         * Local development:
         * http://localhost:8000/api
         *
         * Production:
         * Set window.LANDGUARD_API_URL before
         * loading the application.
         */

        baseURL:
            window.LANDGUARD_API_URL ||
            (
                window.location.hostname === "localhost" ||
                window.location.hostname === "127.0.0.1"
                    ? "http://localhost:8000/api"
                    : "https://landguard-ai-gutl.onrender.com/api"
            ),

        timeout: 15000
    },

    features: {

        liveWeather: true,

        regionalIntelligence: true,

        predictions: true,

        alerts: true,

        analytics: true,

        satelliteIntelligence: true,

        sensorNetwork: true,

        aiInsights: true,

        aiCopilot: true,

        scenarioSimulator: true,

        evacuationPlanner: true,

        responsePlanner: true
    }

};
