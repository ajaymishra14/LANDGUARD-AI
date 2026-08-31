window.LANDGUARD_UTILS = {

    formatNumber(value) {

        return Number(value || 0)
            .toLocaleString("en-IN");

    },


    formatDate(date) {

        return new Date(date)
            .toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short"
            });

    },


    riskClass(score) {

        if (score >= 85) return "critical";

        if (score >= 70) return "high";

        if (score >= 40) return "moderate";

        return "low";

    },


    escapeHTML(value) {

        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");

    }

};
