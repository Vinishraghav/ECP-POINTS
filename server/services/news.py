from __future__ import annotations

from datetime import datetime, timedelta
from typing import List, Dict

# Simple stub returning a few curated news items. Replace with scraping or real APIs later.

def fetch_news_feed() -> List[Dict]:
    now = datetime.utcnow()
    return [
        {
            "title": "UN: Global drive to plant 1B trees",
            "source": "UN Environment",
            "link": "https://www.unep.org/",
            "date": (now - timedelta(hours=6)).isoformat(),
        },
        {
            "title": "How composting reduces methane emissions",
            "source": "Green Times",
            "link": "https://example.com/composting",
            "date": (now - timedelta(days=1)).isoformat(),
        },
        {
            "title": "Cities reward residents for recycling",
            "source": "Eco News",
            "link": "https://example.com/recycling-rewards",
            "date": (now - timedelta(days=2)).isoformat(),
        },
    ]
