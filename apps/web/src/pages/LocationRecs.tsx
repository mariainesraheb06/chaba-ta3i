// apps/web/src/pages/LocationRecs.tsx
import { useState } from "react";
import { api } from "../lib/api";
import GlassCard from "../components/GlassCard";
import SlideUp from "../components/SlideUp";

interface Place {
  id: string;
  name: string;
  category: string;
  lat: number;
  lng: number;
  distanceKm: number;
}

const categories = [
  { key: "gym", label: "Gyms", emoji: "🏋️" },
  { key: "healthy_food", label: "Healthy Food", emoji: "🥗" },
  { key: "park", label: "Parks", emoji: "🌳" },
  { key: "yoga", label: "Yoga", emoji: "🧘" },
];

function LocationRecs() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function requestLocationAndSearch(category: string) {
    setError("");
    setActiveCategory(category);
    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        try {
          const data = await api.getNearbyPlaces(lat, lng, category);
          setPlaces(data);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Failed to fetch places");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location permission denied. Enable location access to see nearby recommendations.");
        setLoading(false);
      }
    );
  }

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <h2 className="text-2xl font-bold font-display text-petal-200 mb-4 text-center">
          Nearby For You
        </h2>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => requestLocationAndSearch(cat.key)}
              className={`p-3 rounded-xl text-sm font-medium transition ${
                activeCategory === cat.key
                  ? "bg-petal-600 text-white shadow-[0_0_15px_rgba(249,90,156,0.4)]"
                  : "bg-white/5 border border-white/10 text-gray-300 hover:border-petal-400/40"
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {loading && <p className="text-gray-400 text-center">Finding nearby places...</p>}
        {error && <p className="text-red-400 text-center text-sm">{error}</p>}

        {!loading && activeCategory && places.length === 0 && !error && (
          <GlassCard>
            <p className="text-gray-400 text-center py-6">
              No results found nearby for this category — try a different one, or check back later.
            </p>
          </GlassCard>
        )}

        {places.map((place) => (
          <GlassCard key={place.id} className="mb-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-200">{place.name}</p>
                <p className="text-xs text-gray-500">{place.distanceKm} km away</p>
              </div>
              
                href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs bg-petal-600 text-white px-3 py-1.5 rounded-lg"
              >
                Open in Maps
              </a>
            </div>
          </GlassCard>
        ))}
      </div>
    </SlideUp>
  );
}

export default LocationRecs;