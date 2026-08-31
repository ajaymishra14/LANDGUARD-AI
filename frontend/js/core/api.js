/*
 * LANDGUARD-AI
 * Central Backend API Client
 */

window.LANDGUARD = window.LANDGUARD || {};

LANDGUARD.API = {

    baseURL:
        window.LANDGUARD_CONFIG?.api?.baseURL ||
        "https://landguard-ai-gutl.onrender.com/api",

    timeout:
        window.LANDGUARD_CONFIG?.api?.timeout ||
        10000,


    async request(endpoint, options = {}) {

        const controller = new AbortController();

        const timer = setTimeout(
            () => controller.abort(),
            this.timeout
        );

        try {

            const response = await fetch(
                this.baseURL + endpoint,
                {
                    ...options,
                    signal: controller.signal,
                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json",
                        ...(options.headers || {})
                    }
                }
            );

            if (!response.ok) {

                throw new Error(
                    `API ${response.status}: ${response.statusText}`
                );

            }

            const contentType =
                response.headers.get("content-type") || "";

            if (!contentType.includes("application/json")) {
                return await response.text();
            }

            return await response.json();

        } finally {

            clearTimeout(timer);

        }

    },


    async health() {
        return this.request("/health");
    },


    async snapshot() {
        return this.request("/snapshot");
    },


    async regions() {
        return this.request("/regions");
    },


    async predictions() {
        return this.request("/predictions");
    },


    async alerts() {
        return this.request("/alerts");
    },


    async analytics() {
        return this.request("/analytics");
    },


    async weather(params = "") {
        return this.request(
            `/weather${params ? `?${params}` : ""}`
        );
    },


    async terrain(params = "") {
        return this.request(
            `/terrain${params ? `?${params}` : ""}`
        );
    },


    async infrastructure(params = "") {
        return this.request(
            `/infrastructure${params ? `?${params}` : ""}`
        );
    },


    async satellite(params = "") {
        return this.request(
            `/satellite${params ? `?${params}` : ""}`
        );
    },


    async sensors(params = "") {
        return this.request(
            `/sensors${params ? `?${params}` : ""}`
        );
    },


    async reports(params = "") {
        return this.request(
            `/reports${params ? `?${params}` : ""}`
        );
    },


    async insights(params = "") {
        return this.request(
            `/insights${params ? `?${params}` : ""}`
        );
    },


    async scenarios(params = "") {
        return this.request(
            `/scenarios${params ? `?${params}` : ""}`
        );
    },


    async situationReports(params = "") {
        return this.request(
            `/situation-reports${params ? `?${params}` : ""}`
        );
    },


    async responsePlans(params = "") {
        return this.request(
            `/response-plans${params ? `?${params}` : ""}`
        );
    },


    async evacuationPlans(params = "") {
        return this.request(
            `/evacuation-plans${params ? `?${params}` : ""}`
        );
    },


    async copilot(message) {

        return this.request(
            "/copilot",
            {
                method: "POST",
                body: JSON.stringify({
                    message
                })
            }
        );

    }

};


/*
 * Global API helper.
 */

LANDGUARD.API.isOnline = false;

LANDGUARD.API.checkConnection = async function () {

    try {

        await this.health();

        this.isOnline = true;

        window.dispatchEvent(
            new CustomEvent(
                "landguard:api-online"
            )
        );

        return true;

    } catch (error) {

        this.isOnline = false;

        window.dispatchEvent(
            new CustomEvent(
                "landguard:api-offline",
                {
                    detail: error
                }
            )
        );

        return false;

    }

};
