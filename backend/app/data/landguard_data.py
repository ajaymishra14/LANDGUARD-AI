from datetime import datetime, timezone


def get_regions():
    return [
        {
            "id": "NER-001",
            "name": "Sikkim",
            "state": "Sikkim",
            "risk": 72,
            "risk_level": "HIGH",
            "rainfall": 84,
            "soil_moisture": 78,
            "slope": 61,
            "status": "Monitoring"
        },
        {
            "id": "NER-002",
            "name": "Darjeeling Hills",
            "state": "West Bengal",
            "risk": 68,
            "risk_level": "HIGH",
            "rainfall": 76,
            "soil_moisture": 71,
            "slope": 65,
            "status": "Monitoring"
        },
        {
            "id": "NER-003",
            "name": "Arunachal Pradesh",
            "state": "Arunachal Pradesh",
            "risk": 61,
            "risk_level": "MODERATE",
            "rainfall": 69,
            "soil_moisture": 64,
            "slope": 72,
            "status": "Stable"
        },
        {
            "id": "NER-004",
            "name": "Meghalaya",
            "state": "Meghalaya",
            "risk": 55,
            "risk_level": "MODERATE",
            "rainfall": 63,
            "soil_moisture": 67,
            "slope": 49,
            "status": "Stable"
        }
    ]


def get_predictions():
    return [
        {
            "id": "PRED-001",
            "region": "Sikkim",
            "probability": 72,
            "risk_level": "HIGH",
            "confidence": 91,
            "forecast_window": "24-48 hours"
        },
        {
            "id": "PRED-002",
            "region": "Darjeeling Hills",
            "probability": 68,
            "risk_level": "HIGH",
            "confidence": 87,
            "forecast_window": "24-48 hours"
        },
        {
            "id": "PRED-003",
            "region": "Arunachal Pradesh",
            "probability": 61,
            "risk_level": "MODERATE",
            "confidence": 84,
            "forecast_window": "48-72 hours"
        }
    ]


def get_alerts():
    return [
        {
            "id": "ALT-001",
            "severity": "CRITICAL",
            "region": "Sikkim",
            "message": "High rainfall and elevated soil moisture detected.",
            "status": "ACTIVE"
        },
        {
            "id": "ALT-002",
            "severity": "HIGH",
            "region": "Darjeeling Hills",
            "message": "Slope instability indicators increasing.",
            "status": "ACTIVE"
        },
        {
            "id": "ALT-003",
            "severity": "MEDIUM",
            "region": "Meghalaya",
            "message": "Environmental conditions require monitoring.",
            "status": "MONITORING"
        }
    ]


def get_analytics():
    regions = get_regions()
    predictions = get_predictions()
    alerts = get_alerts()

    return {
        "regions_monitored": len(regions),
        "high_risk_regions": sum(
            1 for region in regions
            if region["risk_level"] == "HIGH"
        ),
        "active_predictions": len(predictions),
        "active_alerts": sum(
            1 for alert in alerts
            if alert["status"] == "ACTIVE"
        ),
        "average_risk": round(
            sum(region["risk"] for region in regions) / len(regions)
        ),
        "system_status": "OPERATIONAL"
    }


def get_system_snapshot():
    return {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "regions": get_regions(),
        "predictions": get_predictions(),
        "alerts": get_alerts(),
        "analytics": get_analytics()
    }
