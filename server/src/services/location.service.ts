// server/src/services/location.service.ts
// Uses the free OpenStreetMap Overpass API — no key required, no cost.

interface Place {
  id: string;
  name: string;
  category: string;
  lat: number;
  lng: number;
  distanceKm: number;
}

// Haversine formula: calculates straight-line distance between two lat/lng points, in km.
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Maps our app's simple categories to OpenStreetMap's tagging system.
// The "~" operator matches any alternative in the pipe-separated list, widening the search.
const CATEGORY_QUERIES: Record<string, string> = {
  gym: 'node["leisure"="fitness_centre"]',
  healthy_food: 'node["shop"~"health_food|organic"]',
  park: 'node["leisure"~"park|garden"]',
  yoga: 'node["sport"="yoga"]',
};

export async function findNearbyPlaces(
  lat: number,
  lng: number,
  category: string,
  radiusMeters: number = 3000
): Promise<Place[]> {
  const queryTag = CATEGORY_QUERIES[category];
  if (!queryTag) {
    throw new Error(`Unknown category: ${category}`);
  }

  const overpassQuery = `
    [out:json][timeout:25];
    ${queryTag}(around:${radiusMeters},${lat},${lng});
    out body;
  `;

  // Try up to 2 times, since the free public Overpass server occasionally
  // times out under load — a quick retry often succeeds on the second attempt.
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: `data=${encodeURIComponent(overpassQuery)}`,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Accept": "application/json",
          "User-Agent": "ChabaTa3i/1.0 (educational project)",
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.log("Overpass API error:", response.status, errorText);
        throw new Error(`Overpass API request failed: ${response.status}`);
      }

      const data = await response.json();

      const places: Place[] = data.elements
        .filter((el: any) => el.tags?.name)
        .map((el: any) => ({
          id: el.id.toString(),
          name: el.tags.name,
          category,
          lat: el.lat,
          lng: el.lon,
          distanceKm: Math.round(calculateDistance(lat, lng, el.lat, el.lon) * 10) / 10,
        }))
        .sort((a: Place, b: Place) => a.distanceKm - b.distanceKm)
        .slice(0, 10);

      return places;
    } catch (err) {
      lastError = err;
      console.log(`Overpass attempt ${attempt + 1} failed, ${attempt === 0 ? "retrying..." : "giving up."}`);
    }
  }

  throw lastError;
}