from typing import Dict, Any

# Simple rules-based engine
# - Base points per action type
# - Bonus multiplier for high CO2 absorbing plants

BASE_POINTS = {
    "waste_segregation": 20,
    "tree_plantation": 100,
    "clean_up_drive": 60,
    "recycling": 30,
    "plant_recognition": 40,  # base for AI-detected plant
}


def calculate_points(action_type: str, metadata: Dict[str, Any] | None = None) -> int:
    metadata = metadata or {}
    base = BASE_POINTS.get(action_type, 10)

    # Bonus for high CO2 plants
    co2_class = (metadata.get("plant_co2_class") or metadata.get("co2_class") or "").lower()
    co2_absorption = float(metadata.get("co2_absorption", 0) or 0)

    multiplier = 1.0
    if co2_class in {"high", "very_high"} or co2_absorption >= 30:  # arbitrary threshold
        multiplier = 2.0
    elif co2_class in {"medium"} or 15 <= co2_absorption < 30:
        multiplier = 1.5

    return int(round(base * multiplier))
