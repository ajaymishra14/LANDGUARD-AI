document.addEventListener("DOMContentLoaded", () => {

    const filterButtons =
        document.querySelectorAll(
            ".alert-filter-button"
        );

    const alerts =
        document.querySelectorAll(
            ".warning-alert"
        );


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const filter =
                button.dataset.filter;


            alerts.forEach(alert => {

                if (
                    filter === "all" ||
                    alert.dataset.level === filter
                ) {

                    alert.style.display = "";

                } else {

                    alert.style.display = "none";

                }

            });

        });

    });


    /*
     * Operational action feedback.
     * This keeps the prototype interactive without
     * pretending that a real emergency notification
     * has actually been dispatched.
     */

    const actionButtons =
        document.querySelectorAll(
            ".alert-action"
        );


    actionButtons.forEach(button => {

        button.addEventListener("click", () => {

            const original =
                button.textContent;

            button.textContent =
                button.classList.contains("primary")
                    ? "Queued"
                    : "Selected";

            button.disabled = true;


            setTimeout(() => {

                button.textContent =
                    original;

                button.disabled = false;

            }, 1200);

        });

    });

});
