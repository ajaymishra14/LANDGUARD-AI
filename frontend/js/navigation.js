/*
 * LANDGUARD AI
 * GLOBAL NAVIGATION + LAYOUT CONTROLLER
 *
 * SINGLE STANDARD LAYOUT
 *
 * body
 * └── .app-shell
 *     ├── #sidebar.sidebar
 *     └── .main-area
 *         ├── #topbar.topbar
 *         └── .page-content
 */

const navigationItems = [
    {
        section: "COMMAND",
        items: [
            { label: "Dashboard", icon: "⌂", page: "dashboard.html" },
            { label: "Risk Intelligence", icon: "◉", page: "risk-map.html" },
            { label: "Predictions", icon: "⌁", page: "predictions.html" },
            { label: "Alerts", icon: "!", page: "alerts.html", badge: "4" }
        ]
    },
    {
        section: "INTELLIGENCE",
        items: [
            { label: "Locations", icon: "⌖", page: "locations.html" },
            { label: "Weather", icon: "☁", page: "weather.html" },
            { label: "Terrain", icon: "◇", page: "terrain.html" },
            { label: "Historical Analysis", icon: "◫", page: "history.html" },
            { label: "Scenario Simulator", icon: "◎", page: "scenario-simulator.html" }
        ]
    },
    {
        section: "OPERATIONS",
        items: [
            { label: "Infrastructure", icon: "▣", page: "infrastructure.html" },
            { label: "AI Insights", icon: "✦", page: "ai-insights.html" },
            { label: "AI Copilot", icon: "◈", page: "ai-copilot.html" },
            { label: "Risk Forecast", icon: "◒", page: "risk-forecast.html" },
            { label: "Situation Reports", icon: "▤", page: "situation-reports.html" },
            { label: "Response Planner", icon: "⚕", page: "response-planner.html" },
            { label: "Evacuation Planner", icon: "⇩", page: "evacuation-planner.html" },
            { label: "Satellite Intelligence", icon: "◉", page: "satellite-intelligence.html" },
            { label: "Sensor Network", icon: "⌁", page: "sensor-network.html" },
            { label: "Reports", icon: "▤", page: "reports.html" }
        ]
    }
];


/* ============================================================
   CURRENT PAGE
   ============================================================ */

function getCurrentPage() {

    const path = window.location.pathname;
    const current = path.split("/").pop();

    if (!current || current === "index.html") {
        return "dashboard.html";
    }

    return current;
}


/* ============================================================
   REMOVE OLD / DUPLICATE GLOBAL LAYOUT
   ============================================================ */

function cleanGlobalLayout() {

    const body = document.body;

    if (!body) return;

    /*
     * Keep only the first app-shell.
     */

    const shells = [...document.querySelectorAll(".app-shell")];

    shells.slice(1).forEach(shell => shell.remove());


    /*
     * Remove duplicate global sidebar/topbar nodes.
     */

    const sidebars = [...document.querySelectorAll("#sidebar")];

    sidebars.slice(1).forEach(el => el.remove());


    const topbars = [...document.querySelectorAll("#topbar")];

    topbars.slice(1).forEach(el => el.remove());
}


/* ============================================================
   BUILD STANDARD LAYOUT
   ============================================================ */

function normalizeLayout() {

    const body = document.body;

    if (!body) return null;

    cleanGlobalLayout();


    /*
     * Existing shell or create one.
     */

    let shell = document.querySelector(".app-shell");

    if (!shell) {

        shell = document.createElement("div");
        shell.className = "app-shell";

        body.insertBefore(
            shell,
            body.firstChild
        );
    }


    /*
     * Find the existing page content.
     *
     * IMPORTANT:
     * We do NOT move arbitrary elements around.
     * We only normalize the main/page container.
     */

    let main =
        shell.querySelector(":scope > .main-area") ||
        document.querySelector("main.main-area") ||
        document.querySelector("main.page-shell") ||
        document.querySelector("main.page-content");


    /*
     * If there is no main container,
     * collect page content into one.
     */

    if (!main) {

        main = document.createElement("main");
        main.className = "main-area";

        const movable = [...body.children].filter(
            element =>
                element !== shell &&
                element.tagName !== "SCRIPT" &&
                element.tagName !== "LINK"
        );

        movable.forEach(element => {
            main.appendChild(element);
        });
    }


    /*
     * Convert page-shell to main-area.
     */

    main.classList.remove("page-shell");
    main.classList.add("main-area");


    /*
     * Make sure main belongs to shell.
     */

    if (main.parentElement !== shell) {
        shell.appendChild(main);
    }


    /*
     * Remove duplicate global nodes from main.
     */

    const mainSidebars = [
        ...main.querySelectorAll("#sidebar")
    ];

    mainSidebars.forEach(el => el.remove());


    const mainTopbars = [
        ...main.querySelectorAll("#topbar")
    ];

    /*
     * Preserve the first topbar if one already exists.
     */

    const existingTopbar =
        mainTopbars[0] || null;

    mainTopbars
        .slice(1)
        .forEach(el => el.remove());


    /*
     * Find page content.
     */

    let content =
        main.querySelector(":scope > .page-content");


    /*
     * If page-shell was previously inside main,
     * convert it.
     */

    if (!content) {

        const oldShell =
            main.querySelector(":scope > .page-shell");

        if (oldShell) {

            oldShell.classList.remove("page-shell");
            oldShell.classList.add("page-content");

            content = oldShell;
        }
    }


    /*
     * If still missing, create page-content
     * and move page-specific content into it.
     */

    if (!content) {

        content = document.createElement("section");
        content.className = "page-content";

        const children = [...main.children];

        children.forEach(child => {

            if (
                child === existingTopbar ||
                child.id === "topbar" ||
                child.classList.contains("topbar")
            ) {
                return;
            }

            content.appendChild(child);
        });

        main.appendChild(content);
    }


    content.classList.remove("page-shell");
    content.classList.add("page-content");


    /*
     * Sidebar
     */

    let sidebar =
        shell.querySelector(":scope > #sidebar");

    if (!sidebar) {

        sidebar = document.createElement("aside");

        sidebar.id = "sidebar";
        sidebar.className = "sidebar";

        shell.insertBefore(
            sidebar,
            shell.firstChild
        );
    }


    /*
     * Topbar
     */

    let topbar =
        main.querySelector(":scope > #topbar");

    if (!topbar) {

        topbar = document.createElement("header");

        topbar.id = "topbar";
        topbar.className = "topbar";

        main.insertBefore(
            topbar,
            main.firstChild
        );
    }

    topbar.classList.add("topbar");


    /*
     * Final order:
     *
     * shell
     * ├── sidebar
     * └── main
     *     ├── topbar
     *     └── page-content
     */

    if (sidebar.parentElement !== shell) {
        shell.insertBefore(
            sidebar,
            shell.firstChild
        );
    }

    if (main.parentElement !== shell) {
        shell.appendChild(main);
    }

    if (topbar.parentElement !== main) {
        main.insertBefore(
            topbar,
            main.firstChild
        );
    }

    if (content.parentElement !== main) {
        main.appendChild(content);
    }


    return {
        shell,
        sidebar,
        main,
        topbar,
        content
    };
}


/* ============================================================
   SIDEBAR
   ============================================================ */

function renderSidebar() {

    const sidebar =
        document.querySelector("#sidebar");

    if (!sidebar) return;

    const currentPage =
        getCurrentPage();


    sidebar.innerHTML = `

        <div class="brand">

            <div class="brand-mark">
                <span>LG</span>
            </div>

            <div class="brand-info">

                <div class="brand-name">
                    LANDGUARD
                </div>

                <div class="brand-ai">
                    AI • INTELLIGENCE
                </div>

            </div>

        </div>


        <div class="sidebar-scroll">

            ${navigationItems.map(section => `

                <div class="nav-section">

                    <div class="nav-section-title">
                        ${section.section}
                    </div>

                    <div class="nav-items">

                        ${section.items.map(item => {

                            const active =
                                currentPage === item.page;

                            return `

                                <a
                                    href="${item.page}"
                                    class="nav-item ${active ? "active" : ""}"
                                >

                                    <span class="nav-icon">
                                        ${item.icon}
                                    </span>

                                    <span class="nav-label">
                                        ${item.label}
                                    </span>

                                    ${
                                        item.badge
                                            ? `
                                                <span class="nav-badge">
                                                    ${item.badge}
                                                </span>
                                            `
                                            : ""
                                    }

                                </a>

                            `;

                        }).join("")}

                    </div>

                </div>

            `).join("")}

        </div>


        <div class="sidebar-footer">

            <div class="system-status">

                <span class="status-dot live"></span>

                <div>

                    <strong>
                        Systems Operational
                    </strong>

                    <span>
                        All services online
                    </span>

                </div>

            </div>


            <a
                href="settings.html"
                class="settings-link"
            >
                ⚙
                <span>Settings</span>
            </a>

        </div>

    `;
}


/* ============================================================
   TOPBAR
   ============================================================ */

function renderTopbar() {

    const topbar =
        document.querySelector("#topbar");

    if (!topbar) return;


    const currentPage =
        getCurrentPage();


    /*
     * NO BACK BUTTON.
     *
     * Navigation is controlled entirely
     * by the sidebar.
     */

    topbar.innerHTML = `

        <div class="topbar-left">

            <button
                class="mobile-menu-button"
                id="mobileMenuButton"
                aria-label="Open navigation"
                type="button"
            >
                ☰
            </button>

            <div>

                <div class="system-label">
                    DISASTER INTELLIGENCE PLATFORM
                </div>

                <div class="live-indicator">

                    <span class="status-dot live"></span>

                    LIVE MONITORING

                </div>

            </div>

        </div>


        <div class="topbar-right">

            <button
                class="topbar-button"
                title="Search"
                type="button"
            >
                ⌕
            </button>


            <button
                class="topbar-button notification-button"
                title="Notifications"
                type="button"
            >
                ♢

                <span class="notification-dot"></span>

            </button>


            <div class="user-profile">

                <div class="avatar">
                    OP
                </div>

                <div class="user-info">

                    <strong>
                        Operations
                    </strong>

                    <span>
                        Control Center
                    </span>

                </div>

            </div>

        </div>

    `;


    /*
     * Mobile menu
     */

    const menuButton =
        document.querySelector(
            "#mobileMenuButton"
        );

    const sidebar =
        document.querySelector(
            "#sidebar"
        );


    menuButton?.addEventListener(
        "click",
        () => {

            sidebar?.classList.toggle(
                "is-open"
            );

        }
    );
}


/* ============================================================
   MOBILE NAVIGATION
   ============================================================ */

document.addEventListener(
    "click",
    event => {

        const navItem =
            event.target.closest(
                ".nav-item"
            );

        if (!navItem) return;

        document
            .querySelector("#sidebar")
            ?.classList.remove("is-open");

    }
);


/* ============================================================
   STARTUP
   ============================================================ */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log(
            "LANDGUARD: Building standard global layout..."
        );


        const layout =
            normalizeLayout();


        if (!layout) {
            console.error(
                "LANDGUARD: Layout initialization failed."
            );
            return;
        }


        renderSidebar();
        renderTopbar();


        console.log(
            "LANDGUARD: Global layout ready."
        );


        console.log({
            shell:
                !!document.querySelector(
                    ".app-shell"
                ),

            sidebar:
                !!document.querySelector(
                    ".app-shell > #sidebar"
                ),

            main:
                !!document.querySelector(
                    ".app-shell > .main-area"
                ),

            topbar:
                !!document.querySelector(
                    ".main-area > #topbar"
                ),

            content:
                !!document.querySelector(
                    ".main-area > .page-content"
                )
        });

    }
);
