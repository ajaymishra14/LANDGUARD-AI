/*
 * LANDGUARD-AI
 * Predictions — Live Backend Integration
 */

document.addEventListener("DOMContentLoaded", async () => {
    console.log("LANDGUARD: Loading live predictions...");

    if (!window.LANDGUARD?.API?.predictions) {
        console.error("LANDGUARD API predictions endpoint unavailable.");
        return;
    }

    try {
        const response = await LANDGUARD.API.predictions();
        const predictions = response?.data || [];

        console.log("LANDGUARD: Predictions received:", predictions);

        if (!predictions.length) {
            console.warn("LANDGUARD: No prediction records returned.");
            return;
        }

        renderPredictionData(predictions);

        document.documentElement.dataset.predictionsStatus = "online";

    } catch (error) {
        console.error(
            "LANDGUARD: Failed to load predictions:",
            error
        );

        document.documentElement.dataset.predictionsStatus = "offline";
    }
});


function renderPredictionData(predictions) {

    /*
     * Explicit backend containers.
     * Existing complex UI is left untouched unless it
     * contains one of these data attributes.
     */

    const container =
        document.querySelector("[data-predictions-list]");

    if (container) {

        container.innerHTML = predictions.map(prediction => `
            <article class="prediction-backend-card">

                <div class="prediction-backend-header">
                    <strong>
                        ${escapeHTML(prediction.region)}
                    </strong>

                    <span class="prediction-risk">
                        ${escapeHTML(prediction.risk_level)}
                    </span>
                </div>

                <div class="prediction-backend-metrics">

                    <div>
                        <span>Probability</span>
                        <strong>
                            ${prediction.probability}%
                        </strong>
                    </div>

                    <div>
                        <span>Confidence</span>
                        <strong>
                            ${prediction.confidence}%
                        </strong>
                    </div>

                    <div>
                        <span>Forecast</span>
                        <strong>
                            ${escapeHTML(prediction.forecast_window)}
                        </strong>
                    </div>

                </div>

            </article>
        `).join("");
    }


    /*
     * Update explicit data attributes.
     */

    predictions.forEach((prediction, index) => {

        const number = index + 1;

        setValue(
            `[data-prediction="${number}-region"]`,
            prediction.region
        );

        setValue(
            `[data-prediction="${number}-probability"]`,
            `${prediction.probability}%`
        );

        setValue(
            `[data-prediction="${number}-confidence"]`,
            `${prediction.confidence}%`
        );

        setValue(
            `[data-prediction="${number}-risk"]`,
            prediction.risk_level
        );

        setValue(
            `[data-prediction="${number}-window"]`,
            prediction.forecast_window
        );
    });


    /*
     * Update generic prediction values if the page uses them.
     */

    const probabilityElements = document.querySelectorAll(
        ".prediction-probability, [data-prediction-probability]"
    );

    probabilityElements.forEach((element, index) => {

        if (predictions[index]) {
            element.textContent =
                `${predictions[index].probability}%`;
        }

    });


    const confidenceElements = document.querySelectorAll(
        ".prediction-confidence, [data-prediction-confidence]"
    );

    confidenceElements.forEach((element, index) => {

        if (predictions[index]) {
            element.textContent =
                `${predictions[index].confidence}%`;
        }

    });
}


function setValue(selector, value) {

    document.querySelectorAll(selector).forEach(element => {
        element.textContent = value ?? "—";
    });

}


function escapeHTML(value) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}
