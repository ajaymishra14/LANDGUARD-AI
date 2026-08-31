/*
 * LANDGUARD AI
 * GLOBAL NAVIGATION + LAYOUT CONTROLLER
 *
 * Every page is normalized into:
 *
 * BODY
 * └── .app-shell
 *     ├── .sidebar
 *     └── .main-area
 *         ├── .topbar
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

function getCurrentPage() {
    const current = window.location.pathname.split("/").pop();

    if (!current || current === "index.html") {
        return "dashboard.html";
    }

    return current;
}


/* ============================================================
   GLOBAL DOM NORMALIZATION
   ============================================================ */

function normalizeLayout() {

    const body = document.body;

    if (!body) return;

    /*
     * Remove duplicate generated/placeholder elements.
     */

    const sidebars = [...document.querySelectorAll("#sidebar")];
    const topbars = [...document.querySelectorAll("#topbar")];

    const sidebar = sidebars[0] || null;
    const topbar = topbars[0] || null;

    sidebars.slice(1).forEach(el => el.remove());
    topbars.slice(1).forEach(el => el.remove());


    /*
     * Find existing application shell.
     */

    let shell = document.querySelector(".app-shell");

    /*
     * Find existing main content.
     */

    let main =
        document.querySelector(".main-area") ||
        document.querySelector("main.page-shell") ||
        document.querySelector("main.page-content");


    /*
     * If the page has no app-shell, create one.
     */

    if (!shell) {

        shell = document.createElement("div");
        shell.className = "app-shell";

        /*
         * We will rebuild the body structure while preserving
         * scripts and page-specific content.
         */

        const children = [...body.children];

        body.insertBefore(shell, body.firstChild);

        children.forEach(child => {

            if (child === shell) return;

            /*
             * Scripts stay outside the application layout.
             */
            if (child.tagName === "SCRIPT") return;

            /*
             * Existing sidebar/topbar placeholders are handled below.
             */
            if (
                child.id === "sidebar" ||
                child.id === "topbar"
            ) {
                return;
            }

            /*
             * Existing main becomes the main-area.
             */
            if (
                child.tagName === "MAIN" ||
                child.classList.contains("page-content") ||
                child.classList.contains("page-shell")
            ) {
                main = child;
                return;
            }
        });

        /*
         * If no main exists, create it and move remaining body
         * content into it.
         */

        if (!main) {
            main = document.createElement("main");
            main.className = "main-area";

            const remaining = [...body.children];

            remaining.forEach(child => {

                if (
                    child === shell ||
                    child.tagName === "SCRIPT"
                ) {
                    return;
                }

                main.appendChild(child);
            });
        }

        shell.appendChild(main);
    }


    /*
     * Ensure sidebar exists.
     */

    let realSidebar = shell.querySelector("#sidebar");

    if (!realSidebar) {

        realSidebar = document.createElement("aside");
        realSidebar.id = "sidebar";
        realSidebar.className = "sidebar";

        shell.insertBefore(
            realSidebar,
            shell.firstChild
        );
    }


    /*
     * Ensure main-area exists.
     */

    let realMain = shell.querySelector(".main-area");

    if (!realMain) {

        realMain = document.createElement("main");
        realMain.className = "main-area";

        /*
         * Move everything from shell except sidebar.
         */

        [...shell.children].forEach(child => {

            if (child !== realSidebar) {
                realMain.appendChild(child);
            }

        });

        shell.appendChild(realMain);
    }


    /*
     * Convert old page-shell/page-content structure.
     */

    realMain.classList.add("main-area");

    let content =
        realMain.querySelector(":scope > .page-content") ||
        realMain.querySelector(":scope > .page-shell");

    /*
     * If main itself contains page content directly, wrap it.
     */

    if (!content) {

        content = document.createElement("section");
        content.className = "page-content";

        [...realMain.children].forEach(child => {

            if (
                child.id === "topbar" ||
                child.classList.contains("topbar")
            ) {
                return;
            }

            content.appendChild(child);
        });

        realMain.appendChild(content);
    }

    content.classList.remove("page-shell");
    content.classList.add("page-content");


    /*
     * Ensure topbar exists inside main-area.
     */

    let realTopbar = realMain.querySelector(
        ":scope > #topbar"
    );

    if (!realTopbar) {

        realTopbar = document.createElement("header");
        realTopbar.id = "topbar";
        realTopbar.className = "topbar";

        realMain.insertBefore(
            realTopbar,
            realMain.firstChild
        );
    }

    realTopbar.classList.add("topbar");


    /*
     * Remove any topbar/sidebar that accidentally ended up
     * inside page content.
     */

    content.querySelectorAll("#sidebar").forEach(el => {
        if (el !== realSidebar) el.remove();
    });

    content.querySelectorAll("#topbar").forEach(el => {
        if (el !== realTopbar) el.remove();
    });


    /*
     * Final guaranteed hierarchy.
     */

    if (realSidebar.parentElement !== shell) {
        shell.insertBefore(realSidebar, shell.firstChild);
    }

    if (realMain.parentElement !== shell) {
        shell.appendChild(realMain);
    }

    if (realTopbar.parentElement !== realMain) {
        realMain.insertBefore(realTopbar, realMain.firstChild);
    }

    if (content.parentElement !== realMain) {
        realMain.appendChild(content);
    }

    /*
     * Prevent duplicate layout nodes.
     */

    document
        .querySelectorAll(".app-shell")
        .forEach((item, index) => {
            if (index > 0) item.remove();
        });

    return {
        shell,
        sidebar: realSidebar,
        main: realMain,
        topbar: realTopbar,
        content
    };
}


/* ============================================================
   SIDEBAR
   ============================================================ */

function renderSidebar() {

    const sidebar = document.querySelector("#sidebar");

    if (!sidebar) return;

    const currentPage = getCurrentPage();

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

                        ${section.items.map(item => `

                            <a
                                href="${item.page}"
                                class="nav-item ${
                                    currentPage === item.page
                                        ? "active"
                                        : ""
                                }"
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

                        `).join("")}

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

    const topbar = document.querySelector("#topbar");

    if (!topbar) return;

    const currentPage = getCurrentPage();

    /*
     * Dashboard = root.
     * Do NOT show Back button there.
     */

    const showBack =
        currentPage !== "dashboard.html";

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

            <button
                class="back-button"
                id="pageBackButton"
                type="button"
                aria-label="Go back"
                style="display:${showBack ? "inline-flex" : "none"}"
            >
                ←
                <span>Back</span>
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


    const menuButton =
        document.querySelector("#mobileMenuButton");

    const sidebar =
        document.querySelector("#sidebar");

    menuButton?.addEventListener("click", () => {
        sidebar?.classList.toggle("is-open");
    });


    const backButton =
        document.querySelector("#pageBackButton");

    backButton?.addEventListener("click", () => {

        if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = "dashboard.html";
        }

    });
}


/* ============================================================
   MOBILE NAVIGATION
   ============================================================ */

function closeMobileNavigation() {

    document
        .querySelector("#sidebar")
        ?.classList.remove("is-open");
}


document.addEventListener("click", event => {

    const navItem =
        event.target.closest(".nav-item");

    if (navItem) {
        closeMobileNavigation();
    }

});


/* ============================================================
   STARTUP
   ============================================================ */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log(
            "LANDGUARD: Normalizing global layout..."
        );

        const layout = normalizeLayout();

        renderSidebar();
        renderTopbar();

        console.log(
            "LANDGUARD: Global layout ready."
        );

        console.log({
            shell: !!layout?.shell,
            sidebar: !!document.querySelector("#sidebar"),
            main: !!document.querySelector(".main-area"),
            topbar: !!document.querySelector("#topbar"),
            content: !!document.querySelector(".main-area > .page-content")
        });

    }
);
