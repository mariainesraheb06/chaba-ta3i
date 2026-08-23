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
const CATEGORY_QUERIES: Record<string, string> = {
  gym: 'node["leisure"="fitness_centre"]',
  healthy_food: 'node["shop"="health_food"]',
  park: 'node["leisure"="park"]',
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

  // Overpass QL: find nodes matching the tag within radiusMeters of (lat, lng).
  const overpassQuery = `
    [out:json][timeout:25];
    ${queryTag}(around:${radiusMeters},${lat},${lng});
    out body;
  `;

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
    .filter((el: any) => el.tags?.name) // skip unnamed nodes, not useful to show
    .map((el: any) => ({
      id: el.id.toString(),
      name: el.tags.name,
      category,
      lat: el.lat,
      lng: el.lon,
      distanceKm: Math.round(calculateDistance(lat, lng, el.lat, el.lon) * 10) / 10,
    }))
    .sort((a: Place, b: Place) => a.distanceKm - b.distanceKm)
    .slice(0, 10); // top 10 closest

  return places;
}