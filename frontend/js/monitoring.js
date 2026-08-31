const monitoringData = {

    "east-sikkim": {
        location: "East Sikkim",
        state: "Sikkim",
        rainfall: "128 mm",
        soil: "76%",
        temperature: "22.4°C",
        wind: "14 km/h",
        humidity: "84%"
    },

    "west-kameng": {
        location: "West Kameng",
        state: "Arunachal Pradesh",
        rainfall: "112 mm",
        soil: "71%",
        temperature: "20.8°C",
        wind: "11 km/h",
        humidity: "81%"
    },

    "cherrapunji": {
        location: "Cherrapunji",
        state: "Meghalaya",
        rainfall: "164 mm",
        soil: "79%",
        temperature: "19.6°C",
        wind: "17 km/h",
        humidity: "91%"
    },

    "aizawl": {
        location: "Aizawl",
        state: "Mizoram",
        rainfall: "94 mm",
        soil: "68%",
        temperature: "23.1°C",
        wind: "12 km/h",
        humidity: "78%"
    },

    "imphal": {
        location: "Imphal",
        state: "Manipur",
        rainfall: "76 mm",
        soil: "62%",
        temperature: "24.3°C",
        wind: "9 km/h",
        humidity: "74%"
    },

    "kohima": {
        location: "Kohima",
        state: "Nagaland",
        rainfall: "61 mm",
        soil: "58%",
        temperature: "21.7°C",
        wind: "8 km/h",
        humidity: "72%"
    }

};


function updateMonitoring(data) {

    document.getElementById(
        "monitorLocation"
    ).textContent = data.location;

    document.getElementById(
        "monitorRegion"
    ).textContent =
        `${data.state} • Northeastern Region`;

    document.getElementById(
        "rainfallValue"
    ).textContent = data.rainfall;

    document.getElementById(
        "soilValue"
    ).textContent = data.soil;

    document.getElementById(
        "temperatureValue"
    ).textContent = data.temperature;

    document.getElementById(
        "windValue"
    ).textContent = data.wind;

    document.getElementById(
        "humidityValue"
    ).textContent = data.humidity;


    updateEnvironmentalStatus(
        data.rainfall,
        data.soil
    );
}


function updateEnvironmentalStatus(
    rainfall,
    soil
) {

    const rainfallNumber =
        parseFloat(rainfall);

    const soilNumber =
        parseFloat(soil);


    const rainfallStatus =
        document.getElementById(
            "rainfallStatus"
        );

    const soilStatus =
        document.getElementById(
            "soilStatus"
        );


    if (rainfallNumber >= 120) {

        rainfallStatus.textContent =
            "Significantly above baseline";

    } else if (rainfallNumber >= 80) {

        rainfallStatus.textContent =
            "Above baseline";

    } else {

        rainfallStatus.textContent =
            "Within monitored range";

    }


    if (soilNumber >= 75) {

        soilStatus.textContent =
            "High saturation";

    } else if (soilNumber >= 60) {

        soilStatus.textContent =
            "Elevated saturation";

    } else {

        soilStatus.textContent =
            "Normal range";

    }

}


function animateRainfallChart() {

    const bars =
        document.querySelectorAll(
            ".rain-bars span"
        );

    bars.forEach(
        (bar, index) => {

            bar.style.transform =
                "scaleY(0)";

            bar.style.transformOrigin =
                "bottom";

            setTimeout(() => {

                bar.style.transition =
                    "transform .45s ease";

                bar.style.transform =
                    "scaleY(1)";

            }, index * 45);

        }
    );

}


function initializeMonitoring() {

    const selector =
        document.getElementById(
            "monitorLocationSelect"
        );

    if (!selector) return;


    updateMonitoring(
        monitoringData[selector.value]
    );


    selector.addEventListener(
        "change",
        () => {

            const data =
                monitoringData[
                    selector.value
                ];

            if (data) {

                updateMonitoring(data);

                animateRainfallChart();

            }

        }
    );


    animateRainfallChart();

}


document.addEventListener(
    "DOMContentLoaded",
    initializeMonitoring
);
