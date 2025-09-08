from __future__ import annotations

import hashlib
from typing import Dict

# Stub plant analyzer for MVP. Replaces real ML with a deterministic pseudo-result
# based on the image URL. This allows frontends to integrate now and swap later.

_SPECIES = [
    "Neem",
    "Peepal",
    "Mango",
    "Banyan",
    "Ashoka",
    "Gulmohar",
    "Teak",
]


def _score(url: str) -> int:
    h = hashlib.sha256(url.encode("utf-8")).hexdigest()
    return int(h[:8], 16)  # 32-bit int


def analyze_plant_image(image_url: str) -> Dict:
    s = _score(image_url)
    species = _SPECIES[s % len(_SPECIES)]
    # Fake some ranges
    predicted_yield = round(5 + (s % 50) / 2, 2)  # 5..30 units/year
    co2_absorption = round(10 + (s % 50) * 0.8, 2)  # 10..50
    o2_release = round(8 + (s % 40) * 0.7, 2)  # 8..36

    co2_class = "low"
    if co2_absorption >= 35:
        co2_class = "high"
    elif co2_absorption >= 20:
        co2_class = "medium"

    return {
        "species": species,
        "yield": predicted_yield,
        "co2_absorption": co2_absorption,
        "o2_release": o2_release,
        "co2_class": co2_class,
        "confidence": 0.6 + (s % 40) / 100.0,  # 0.6..0.99
    }
