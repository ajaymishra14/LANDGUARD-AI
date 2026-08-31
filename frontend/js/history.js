const historicalEvents = [

    {
        id: "LH-1284",
        date: "2026-07-18",
        location: "Gangtok",
        state: "Sikkim",
        region: "sikkim",
        severity: "critical",
        rainfall: "142 mm"
    },

    {
        id: "LH-1279",
        date: "2026-06-27",
        location: "West Kameng",
        state: "Arunachal Pradesh",
        region: "arunachal",
        severity: "high",
        rainfall: "118 mm"
    },

    {
        id: "LH-1264",
        date: "2026-06-11",
        location: "Cherrapunji",
        state: "Meghalaya",
        region: "meghalaya",
        severity: "high",
        rainfall: "176 mm"
    },

    {
        id: "LH-1198",
        date: "2025-08-19",
        location: "Aizawl",
        state: "Mizoram",
        region: "mizoram",
        severity: "moderate",
        rainfall: "96 mm"
    },

    {
        id: "LH-1142",
        date: "2025-07-08",
        location: "Kohima",
        state: "Nagaland",
        region: "nagaland",
        severity: "high",
        rainfall: "121 mm"
    },

    {
        id: "LH-1088",
        date: "2024-09-12",
        location: "Imphal",
        state: "Manipur",
        region: "manipur",
        severity: "moderate",
        rainfall: "87 mm"
    },

    {
        id: "LH-1021",
        date: "2024-07-29",
        location: "Namchi",
        state: "Sikkim",
        region: "sikkim",
        severity: "critical",
        rainfall: "151 mm"
    },

    {
        id: "LH-0942",
        date: "2023-08-04",
        location: "Tawang",
        state: "Arunachal Pradesh",
        region: "arunachal",
        severity: "high",
        rainfall: "129 mm"
    }

];


function renderHistoryEvents() {

    const region =
        document.getElementById(
            "historyRegion"
        ).value;

    const year =
        document.getElementById(
            "historyYear"
        ).value;

    const severity =
        document.getElementById(
            "historySeverity"
        ).value;


    const filtered =
        historicalEvents.filter(event => {

            const regionMatch =
                region === "all" ||
                event.region === region;

            const yearMatch =
                year === "all" ||
                event.date.startsWith(year);

            const severityMatch =
                severity === "all" ||
                event.severity === severity;

            return (
                regionMatch &&
                yearMatch &&
                severityMatch
            );

        });


    const container =
        document.getElementById(
            "historyEventRows"
        );

    container.innerHTML = "";


    filtered.forEach(event => {

        const row =
            document.createElement("div");

        row.className = "event-row";

        row.innerHTML = `

            <span class="event-id">
                ${event.id}
            </span>

            <span>
                ${event.date}
            </span>

            <span>
                ${event.location}
            </span>

            <span>
                ${event.state}
            </span>

            <span>
                <b class="event-severity ${event.severity}">
                    ${event.severity.toUpperCase()}
                </b>
            </span>

            <span>
                ${event.rainfall}
            </span>

        `;

        container.appendChild(row);

    });


    document.getElementById(
        "visibleEvents"
    ).textContent =
        `Showing ${filtered.length} events`;


    document.getElementById(
        "eventCount"
    ).textContent =
        filtered.length === historicalEvents.length
            ? "1,284"
            : filtered.length;

}


function resetHistoryFilters() {

    document.getElementById(
        "historyRegion"
    ).value = "all";

    document.getElementById(
        "historyYear"
    ).value = "all";

    document.getElementById(
        "historySeverity"
    ).value = "all";

    renderHistoryEvents();

}


function initializeHistory() {

    const controls =
        document.querySelectorAll(
            "#historyRegion, #historyYear, #historySeverity"
        );


    controls.forEach(control => {

        control.addEventListener(
            "change",
            renderHistoryEvents
        );

    });


    document.getElementById(
        "resetHistory"
    )?.addEventListener(
        "click",
        resetHistoryFilters
    );


    renderHistoryEvents();

}


document.addEventListener(
    "DOMContentLoaded",
    initializeHistory
);
