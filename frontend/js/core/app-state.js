/*
 * LANDGUARD-AI
 * Unified Application State & Navigation
 */

window.LANDGUARD = window.LANDGUARD || {};

LANDGUARD.APP = {

    storageKey: "landguard-app-state",

    state: {
        regionId: null,
        state: null,
        alertId: null,
        predictionId: null,
        returnPage: null
    },


    /* -----------------------------
       INITIALIZE
    ----------------------------- */

    init() {

        this.restore();

        this.readURL();

        this.syncURL();

        this.highlightNavigation();

        console.log(
            "LANDGUARD APP STATE",
            this.state
        );

    },


    /* -----------------------------
       RESTORE STATE
    ----------------------------- */

    restore() {

        try {

            const saved =
                sessionStorage.getItem(
                    this.storageKey
                );

            if (saved) {

                this.state = {
                    ...this.state,
                    ...JSON.parse(saved)
                };

            }

        } catch (error) {

            console.warn(
                "Unable to restore app state",
                error
            );

        }

    },


    /* -----------------------------
       SAVE STATE
    ----------------------------- */

    save() {

        try {

            sessionStorage.setItem(
                this.storageKey,
                JSON.stringify(this.state)
            );

        } catch (error) {

            console.warn(
                "Unable to save app state",
                error
            );

        }

    },


    /* -----------------------------
       READ URL
    ----------------------------- */

    readURL() {

        const params =
            new URLSearchParams(
                window.location.search
            );


        const region =
            params.get("region");

        const state =
            params.get("state");

        const alert =
            params.get("alert");

        const prediction =
            params.get("prediction");


        if (region)
            this.state.regionId = region;

        if (state)
            this.state.state = state;

        if (alert)
            this.state.alertId = alert;

        if (prediction)
            this.state.predictionId =
                prediction;


        this.save();

    },


    /* -----------------------------
       URL SYNC
    ----------------------------- */

    syncURL() {

        const params =
            new URLSearchParams();


        if (this.state.regionId)
            params.set(
                "region",
                this.state.regionId
            );


        if (this.state.state)
            params.set(
                "state",
                this.state.state
            );


        if (this.state.alertId)
            params.set(
                "alert",
                this.state.alertId
            );


        if (this.state.predictionId)
            params.set(
                "prediction",
                this.state.predictionId
            );


        const query =
            params.toString();


        const newURL =
            window.location.pathname +
            (query ? "?" + query : "");


        window.history.replaceState(
            {},
            "",
            newURL
        );

    },


    /* -----------------------------
       REGION
    ----------------------------- */

    setRegion(regionId) {

        const region =
            LANDGUARD.getRegion(
                regionId
            );


        if (!region) {

            console.warn(
                "Unknown region:",
                regionId
            );

            return null;

        }


        this.state.regionId =
            region.id;

        this.state.state =
            region.state;

        this.state.alertId =
            null;

        this.state.predictionId =
            null;


        this.save();

        this.syncURL();

        return region;

    },


    getRegion() {

        if (
            !this.state.regionId ||
            !LANDGUARD.getRegion
        ) {
            return null;
        }


        return LANDGUARD.getRegion(
            this.state.regionId
        );

    },


    /* -----------------------------
       ALERT
    ----------------------------- */

    setAlert(alertId) {

        this.state.alertId =
            alertId;

        this.save();

        this.syncURL();

    },


    /* -----------------------------
       PREDICTION
    ----------------------------- */

    setPrediction(predictionId) {

        this.state.predictionId =
            predictionId;

        this.save();

        this.syncURL();

    },


    /* -----------------------------
       NAVIGATION
    ----------------------------- */

    navigate(page, options = {}) {

        if (options.region) {

            this.setRegion(
                options.region
            );

        }


        if (options.state) {

            this.state.state =
                options.state;

        }


        if (options.alert) {

            this.setAlert(
                options.alert
            );

        }


        if (options.prediction) {

            this.setPrediction(
                options.prediction
            );

        }


        this.state.returnPage =
            window.location.pathname;


        this.save();


        const params =
            new URLSearchParams();


        if (this.state.regionId)
            params.set(
                "region",
                this.state.regionId
            );


        if (this.state.state)
            params.set(
                "state",
                this.state.state
            );


        if (this.state.alertId)
            params.set(
                "alert",
                this.state.alertId
            );


        if (this.state.predictionId)
            params.set(
                "prediction",
                this.state.predictionId
            );


        const query =
            params.toString();


        window.location.href =
            page +
            (query ? "?" + query : "");

    },


    /* -----------------------------
       CLEAR
    ----------------------------- */

    clearSelection() {

        this.state.regionId = null;
        this.state.state = null;
        this.state.alertId = null;
        this.state.predictionId = null;

        this.save();

        this.syncURL();

    },


    /* -----------------------------
       NAVIGATION HIGHLIGHT
    ----------------------------- */

    highlightNavigation() {

        const current =
            window.location.pathname
                .split("/")
                .pop();


        document
            .querySelectorAll(
                "[data-page]"
            )
            .forEach(link => {

                if (
                    link.dataset.page ===
                    current
                ) {

                    link.classList.add(
                        "active"
                    );

                }

            });

    }

};


document.addEventListener(
    "DOMContentLoaded",
    () => {

        LANDGUARD.APP.init();

    }
);
