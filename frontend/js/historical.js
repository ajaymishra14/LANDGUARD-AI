document.addEventListener(
    "DOMContentLoaded",
    () => {

        const region =
            document.getElementById(
                "historyRegion"
            );

        const severity =
            document.getElementById(
                "historySeverity"
            );

        const period =
            document.getElementById(
                "historyPeriod"
            );

        const apply =
            document.getElementById(
                "applyHistoryFilter"
            );

        const rows =
            document.querySelectorAll(
                "#historyTable tr"
            );

        const visible =
            document.getElementById(
                "visibleEvents"
            );


        function filterEvents() {

            let count = 0;

            rows.forEach(row => {

                const rowRegion =
                    row.dataset.region;

                const rowSeverity =
                    row.dataset.severity;

                const rowYear =
                    row.dataset.year;


                const regionMatch =
                    region.value === "all" ||
                    region.value === rowRegion;

                const severityMatch =
                    severity.value === "all" ||
                    severity.value === rowSeverity;

                const yearMatch =
                    period.value === "all" ||
                    period.value === rowYear;


                if (
                    regionMatch &&
                    severityMatch &&
                    yearMatch
                ) {

                    row.style.display =
                        "";

                    count++;

                } else {

                    row.style.display =
                        "none";

                }

            });


            visible.textContent =
                `SHOWING ${String(count).padStart(2, "0")} EVENTS`;

        }


        apply?.addEventListener(
            "click",
            filterEvents
        );


        region?.addEventListener(
            "change",
            filterEvents
        );

        severity?.addEventListener(
            "change",
            filterEvents
        );

        period?.addEventListener(
            "change",
            filterEvents
        );

    }
);
