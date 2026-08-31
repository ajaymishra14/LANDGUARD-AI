/*
 * LANDGUARD-AI
 * Legacy utility compatibility layer.
 */

window.LANDGUARD = window.LANDGUARD || {};

window.LANDGUARD_UTILS_LEGACY = {

    formatNumber(value) {

        const number =
            Number(value);

        if (!Number.isFinite(number))
            return "0";

        return number.toLocaleString("en-IN");
    },


    formatPercent(value) {

        const number =
            Number(value);

        if (!Number.isFinite(number))
            return "0%";

        return `${Math.round(number)}%`;
    },


    formatDate(value) {

        const date =
            new Date(value);

        if (Number.isNaN(date.getTime()))
            return "—";

        return date.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
    },


    formatDateTime(value) {

        const date =
            new Date(value);

        if (Number.isNaN(date.getTime()))
            return "—";

        return date.toLocaleString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }
        );
    },


    riskClass(score) {

        return LANDGUARD.getRiskLevel?.(
            Number(score)
        ) || "low";
    },


    escapeHTML(value) {

        const div =
            document.createElement("div");

        div.textContent =
            String(value ?? "");

        return div.innerHTML;
    },


    debounce(callback, delay = 250) {

        let timer;

        return (...args) => {

            clearTimeout(timer);

            timer =
                setTimeout(
                    () => callback(...args),
                    delay
                );
        };
    }

};

console.log("LANDGUARD Utility compatibility layer initialized.");
