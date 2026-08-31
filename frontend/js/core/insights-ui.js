/*
 * LANDGUARD AI
 * Explainable Insights UI
 * Backend-connected
 */

document.addEventListener("DOMContentLoaded", async () => {

    const containers =
        document.querySelectorAll("[data-ai-insights]");

    /*
     * Support the existing per-region insight containers too.
     */
    const individualContainers =
        document.querySelectorAll("[data-ai-insight]");

    try {

        if (
            !window.LANDGUARD ||
            !LANDGUARD.API
        ) {
            console.warn(
                "LANDGUARD: API layer unavailable."
            );
            return;
        }

        console.log(
            "LANDGUARD: Loading AI insights from backend..."
        );

        const response =
            await LANDGUARD.API.insights();

        const insights =
            response?.data || [];

        if (!insights.length) {
            console.warn(
                "LANDGUARD: Backend returned no insights."
            );

            containers.forEach(container => {
                container.innerHTML = `
                    <div class="ai-insight-empty">
                        No intelligence data available.
                    </div>
                `;
            });

            return;
        }

        console.log(
            "LANDGUARD: Received",
            insights.length,
            "AI assessments."
        );

        /*
         * Render main AI Insights page.
         */
        containers.forEach(container => {

            container.innerHTML =
                insights
                    .map(renderInsight)
                    .join("");

        });

        /*
         * Render any individual region insight cards.
         */
        individualContainers.forEach(container => {

            const regionId =
                container.dataset.aiInsight;

            const insight =
                insights.find(
                    item => item.id === regionId
                );

            if (!insight) return;

            container.innerHTML =
                renderInsight(insight);

        });

        /*
         * Update selected region information.
         */
        const highestRisk =
            insights
                .slice()
                .sort(
                    (a, b) =>
                        Number(b.risk || 0) -
                        Number(a.risk || 0)
                )[0];

        setText(
            "[data-selected-region]",
            highestRisk?.region || "All Regions"
        );

        setText(
            "[data-selected-state]",
            highestRisk?.state || "Northeast India"
        );

        /*
         * Mark the intelligence layer online.
         */
        document.documentElement.dataset.aiInsights =
            "online";

    } catch (error) {

        console.error(
            "LANDGUARD: AI Insights API error:",
            error
        );

        containers.forEach(container => {

            container.innerHTML = `
                <div class="ai-insight-empty">
                    Intelligence service temporarily unavailable.
                </div>
            `;

        });

        document.documentElement.dataset.aiInsights =
            "offline";
    }

});


function renderInsight(intelligence) {

    const factors = [];

    if (Number(intelligence.rainfall) >= 70) {
        factors.push({
            name: "Rainfall",
            value: `${intelligence.rainfall}%`
        });
    }

    if (Number(intelligence.soil_moisture) >= 70) {
        factors.push({
            name: "Soil Moisture",
            value: `${intelligence.soil_moisture}%`
        });
    }

    if (Number(intelligence.slope) >= 70) {
        factors.push({
            name: "Slope",
            value: `${intelligence.slope}%`
        });
    }

    if (!factors.length) {
        factors.push({
            name: "Overall Risk",
            value: `${intelligence.risk}%`
        });
    }

    return `

        <article class="ai-insight-card">

            <div class="ai-insight-header">

                <div>

                    <span class="eyebrow">
                        AI ASSESSMENT
                    </span>

                    <h3>
                        ${escapeHTML(
                            intelligence.risk_level
                        )}
                        RISK
                    </h3>

                    <span>
                        ${escapeHTML(
                            intelligence.region || "Unknown region"
                        )}
                    </span>

                </div>

                <div class="ai-confidence">

                    ${escapeHTML(
                        String(intelligence.risk)
                    )}%

                    <small>
                        risk score
                    </small>

                </div>

            </div>

            <p class="ai-explanation">
                ${escapeHTML(
                    intelligence.explanation
                )}
            </p>

            <div class="ai-factors">

                ${factors.map(
                    factor => `

                        <div class="ai-factor">

                            <span>
                                ${escapeHTML(factor.name)}
                            </span>

                            <strong>
                                ${escapeHTML(factor.value)}
                            </strong>

                        </div>

                    `
                ).join("")}

            </div>

            <div class="ai-recommendation">

                <span>
                    RECOMMENDED ACTION
                </span>

                <p>
                    ${escapeHTML(
                        intelligence.recommendation
                    )}
                </p>

            </div>

            <div class="ai-trend">

                <span>
                    TREND
                </span>

                <strong>
                    ${escapeHTML(
                        intelligence.trend || "Stable"
                    )}
                </strong>

            </div>

        </article>

    `;
}


function setText(selector, value) {

    document
        .querySelectorAll(selector)
        .forEach(element => {
            element.textContent =
                value ?? "—";
        });

}


function escapeHTML(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}
