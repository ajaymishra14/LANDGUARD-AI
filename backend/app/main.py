from datetime import datetime, timezone

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.data.landguard_data import (
    get_regions,
    get_predictions,
    get_alerts,
    get_analytics,
    get_system_snapshot,
)

app = FastAPI(
    title="LANDGUARD-AI API",
    version="1.0.0",
    description="AI-powered landslide prediction and early warning platform",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api")
async def api_root():
    return {
        "service": "LANDGUARD-AI",
        "status": "online",
        "version": "1.0.0",
    }


@app.get("/api/health")
async def health():
    return {
        "status": "online",
        "service": "LANDGUARD-AI",
        "version": "1.0.0",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@app.get("/api/regions")
async def regions():
    return {
        "success": True,
        "data": get_regions(),
    }


@app.get("/api/predictions")
async def predictions():
    return {
        "success": True,
        "data": get_predictions(),
    }


@app.get("/api/alerts")
async def alerts():
    return {
        "success": True,
        "data": get_alerts(),
    }


@app.get("/api/analytics")
async def analytics():
    return {
        "success": True,
        "data": get_analytics(),
    }


@app.get("/api/snapshot")
async def snapshot():
    return {
        "success": True,
        "data": get_system_snapshot(),
    }


@app.get("/api/weather")
async def weather():
    """
    Weather intelligence endpoint.

    The backend provides the regional environmental context.
    The frontend can combine this with live Open-Meteo weather
    data without breaking the existing weather engine.
    """

    from datetime import datetime, timezone

    return {
        "success": True,
        "data": {
            "region": "Northeast India",
            "source": "LANDGUARD-AI",
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "OPERATIONAL",
            "message": "Weather intelligence API online"
        }
    }


@app.get("/api/terrain")
async def terrain():
    """
    Terrain intelligence endpoint.

    Provides terrain-related indicators derived from
    LANDGUARD-AI regional intelligence data.
    """

    from datetime import datetime, timezone

    try:
        from app.data.landguard_data import get_regions
        REGIONS = get_regions()
    except ImportError:
        REGIONS = []

    data = []

    for region in REGIONS:
        data.append({
            "id": region.get("id"),
            "region": region.get("name"),
            "state": region.get("state"),
            "slope": region.get("slope", 0),
            "soil_moisture": region.get("soil_moisture", 0),
            "risk": region.get("risk", 0),
            "risk_level": region.get("risk_level", "UNKNOWN")
        })

    return {
        "success": True,
        "data": data,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/infrastructure")
async def infrastructure():
    """
    Infrastructure intelligence endpoint.

    Provides infrastructure exposure/risk indicators
    derived from monitored regional intelligence.
    """

    from datetime import datetime, timezone

    try:
        from app.data.landguard_data import get_regions
        REGIONS = get_regions()
    except ImportError:
        REGIONS = []

    data = []

    for region in REGIONS:
        risk = int(region.get("risk", 0))

        if risk >= 70:
            infrastructure_risk = "CRITICAL"
        elif risk >= 55:
            infrastructure_risk = "HIGH"
        elif risk >= 40:
            infrastructure_risk = "MODERATE"
        else:
            infrastructure_risk = "LOW"

        data.append({
            "id": region.get("id"),
            "region": region.get("name"),
            "state": region.get("state"),
            "risk": risk,
            "risk_level": region.get("risk_level", "UNKNOWN"),
            "infrastructure_risk": infrastructure_risk,
            "slope": region.get("slope", 0),
            "soil_moisture": region.get("soil_moisture", 0),
            "rainfall": region.get("rainfall", 0),
            "status": region.get("status", "Monitoring")
        })

    return {
        "success": True,
        "data": data,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/insights")
async def insights():
    """
    AI-style risk intelligence endpoint.

    Generates explainable intelligence from the monitored
    environmental and risk indicators.
    """

    from datetime import datetime, timezone

    try:
        from app.data.landguard_data import get_regions
        REGIONS = get_regions()
    except ImportError:
        REGIONS = []

    results = []

    for region in REGIONS:

        risk = int(region.get("risk", 0))
        rainfall = int(region.get("rainfall", 0))
        soil = int(region.get("soil_moisture", 0))
        slope = int(region.get("slope", 0))

        if risk >= 70:
            level = "HIGH"
        elif risk >= 55:
            level = "MODERATE"
        else:
            level = "LOW"

        factors = []

        if rainfall >= 70:
            factors.append("elevated rainfall")

        if soil >= 70:
            factors.append("high soil moisture")

        if slope >= 70:
            factors.append("steep terrain")

        if factors:
            explanation = (
                f"Risk assessment for {region.get('name')}: "
                + ", ".join(factors)
                + "."
            )
        else:
            explanation = (
                f"Current environmental indicators for "
                f"{region.get('name')} remain within monitored ranges."
            )

        if risk >= 70:
            recommendation = (
                "Maintain enhanced monitoring and prepare "
                "early-warning and response measures."
            )
            trend = "Increasing"
        elif risk >= 55:
            recommendation = (
                "Continue close environmental monitoring "
                "and review local response readiness."
            )
            trend = "Watch"
        else:
            recommendation = (
                "Continue routine monitoring of environmental "
                "and terrain indicators."
            )
            trend = "Stable"

        results.append({
            "id": region.get("id"),
            "region": region.get("name"),
            "state": region.get("state"),
            "risk": risk,
            "risk_level": level,
            "rainfall": rainfall,
            "soil_moisture": soil,
            "slope": slope,
            "explanation": explanation,
            "recommendation": recommendation,
            "trend": trend
        })

    return {
        "success": True,
        "data": results,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


# ============================================================
# EXTENDED INTELLIGENCE APIs
# ============================================================

@app.get("/api/satellite")
async def satellite():
    """Satellite observation intelligence."""

    regions = get_regions()

    data = []

    for region in regions:
        risk = int(region.get("risk", 0))

        data.append({
            "id": region.get("id"),
            "region": region.get("name"),
            "state": region.get("state"),
            "observation_status": "MONITORED",
            "terrain_change": "ELEVATED" if risk >= 70 else "STABLE",
            "surface_condition": (
                "Potential instability indicators"
                if risk >= 70
                else "No significant anomaly detected"
            ),
            "risk": risk
        })

    return {
        "success": True,
        "data": data,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/sensors")
async def sensors():
    """Environmental sensor network intelligence."""

    regions = get_regions()

    critical = sum(
        1 for r in regions
        if int(r.get("risk", 0)) >= 70
    )

    watch = sum(
        1 for r in regions
        if 55 <= int(r.get("risk", 0)) < 70
    )

    return {
        "success": True,
        "data": {
            "network_status": "ONLINE",
            "regions_monitored": len(regions),
            "critical_signals": critical,
            "watch_signals": watch,
            "average_rainfall": round(
                sum(int(r.get("rainfall", 0)) for r in regions)
                / len(regions)
            ) if regions else 0,
            "average_soil_moisture": round(
                sum(int(r.get("soil_moisture", 0)) for r in regions)
                / len(regions)
            ) if regions else 0
        },
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/reports")
async def reports():
    """Operational monitoring reports."""

    analytics = get_analytics()

    return {
        "success": True,
        "data": {
            "report_type": "LANDGUARD Operational Intelligence",
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "summary": analytics,
            "regions": get_regions(),
            "predictions": get_predictions(),
            "alerts": get_alerts()
        },
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/scenarios")
async def scenarios():
    """Risk scenario projections."""

    regions = get_regions()

    data = []

    for region in regions:
        risk = int(region.get("risk", 0))

        data.append({
            "id": region.get("id"),
            "region": region.get("name"),
            "current_risk": risk,
            "baseline": max(0, risk - 10),
            "elevated_rainfall": min(100, risk + 10),
            "extreme_rainfall": min(100, risk + 20),
            "recommended": (
                "Enhanced monitoring"
                if risk >= 70
                else "Routine monitoring"
            )
        })

    return {
        "success": True,
        "data": data,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/situation-reports")
async def situation_reports():
    """Current LANDGUARD situation report."""

    regions = get_regions()
    predictions = get_predictions()
    alerts = get_alerts()

    critical_alerts = [
        alert for alert in alerts
        if alert.get("severity") == "CRITICAL"
    ]

    highest_risk = max(
        regions,
        key=lambda r: int(r.get("risk", 0)),
        default=None
    )

    return {
        "success": True,
        "data": {
            "id": (
                "LGA-SIT-"
                + datetime.now(timezone.utc).strftime("%Y%m%d%H%M%S")
            ),
            "status": "ACTIVE",
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "overall_status": "ELEVATED"
            if critical_alerts
            else "MONITORING",
            "highest_risk_region": (
                highest_risk.get("name")
                if highest_risk else None
            ),
            "regions_monitored": len(regions),
            "active_predictions": len(predictions),
            "active_alerts": len(
                [a for a in alerts if a.get("status") == "ACTIVE"]
            ),
            "critical_alerts": len(critical_alerts),
            "regions": regions,
            "predictions": predictions,
            "alerts": alerts
        },
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/response-plans")
async def response_plans():
    """Recommended response actions derived from current risk."""

    regions = get_regions()

    data = []

    for region in regions:
        risk = int(region.get("risk", 0))

        if risk >= 70:
            priority = "CRITICAL"
            action = "Activate enhanced monitoring and emergency readiness."
        elif risk >= 55:
            priority = "HIGH"
            action = "Increase monitoring frequency and prepare response teams."
        else:
            priority = "ROUTINE"
            action = "Continue routine environmental monitoring."

        data.append({
            "region": region.get("name"),
            "priority": priority,
            "action": action,
            "risk": risk
        })

    return {
        "success": True,
        "data": data,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/evacuation-plans")
async def evacuation_plans():
    """Risk-based evacuation readiness information."""

    regions = get_regions()

    data = []

    for region in regions:
        risk = int(region.get("risk", 0))

        data.append({
            "region": region.get("name"),
            "risk": risk,
            "readiness": (
                "HIGH"
                if risk >= 70
                else "MODERATE"
                if risk >= 55
                else "ROUTINE"
            ),
            "recommendation": (
                "Review evacuation routes and emergency preparedness."
                if risk >= 70
                else "Keep evacuation resources ready."
                if risk >= 55
                else "Maintain standard preparedness."
            )
        })

    return {
        "success": True,
        "data": data,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.post("/api/copilot")
async def copilot(payload: dict):
    """LANDGUARD operational copilot."""

    message = str(payload.get("message", "")).strip()

    if not message:
        return {
            "success": False,
            "error": "Message is required."
        }

    analytics = get_analytics()

    return {
        "success": True,
        "data": {
            "message": (
                "LANDGUARD Copilot processed your request. "
                f"Current system status is {analytics.get('system_status', 'UNKNOWN')}. "
                f"{analytics.get('high_risk_regions', 0)} high-risk regions "
                "are currently monitored."
            ),
            "query": message,
            "system_status": analytics.get("system_status"),
            "high_risk_regions": analytics.get("high_risk_regions")
        },
        "timestamp": datetime.now(timezone.utc).isoformat()
    }
