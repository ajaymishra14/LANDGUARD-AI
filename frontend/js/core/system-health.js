window.LANDGUARD_HEALTH = {

    state: {
        frontend: true,
        dataEngine: false,
        intelligence: false,
        navigation: false
    },


    check() {

        this.state.dataEngine =
            !!window.LANDGUARD;

        this.state.intelligence =
            !!(
                window.LANDGUARD &&
                LANDGUARD.Intelligence
            );

        this.state.navigation =
            !!document.querySelector(
                ".sidebar"
            );


        const healthy =
            Object.values(this.state)
                .every(Boolean);


        console.log(
            "LANDGUARD SYSTEM HEALTH",
            this.state
        );


        return healthy;

    }

};


document.addEventListener(
    "DOMContentLoaded",
    () => {

        setTimeout(
            () => LANDGUARD_HEALTH.check(),
            100
        );

    }
);
