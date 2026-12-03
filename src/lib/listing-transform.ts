import type { SearchListing } from "@/components/sections/properties/SearchInterface";
import type { ListingRow } from "@/db/queries/listings";

// Approximate neighbourhood centre coordinates — KDPA-safe, no exact addresses
const AREA_CENTROIDS: Record<string, [number, number]> = {
  "Thika Town":       [-1.0332, 37.0694],
  "Ruiru":            [-1.1448, 36.9611],
  "Kahawa Sukari":    [-1.1904, 36.9139],
  "Kahawa Wendani":   [-1.1952, 36.9244],
  "Githurai 45":      [-1.2144, 36.9202],
  "Membley":          [-1.1675, 36.9742],
  "Juja":             [-1.1029, 37.0146],
  "Githurai 44":      [-1.2244, 36.9100],
  "Zimmerman":        [-1.2306, 36.8990],
  "Roysambu":         [-1.2217, 36.8836],
  "Kasarani":         [-1.2269, 36.8983],
  "Mwiki":            [-1.2115, 36.9215],
  "Lucky Summer":     [-1.2479, 36.8829],
  "Ruaraka":          [-1.2465, 36.8904],
  "Eastleigh North":  [-1.2740, 36.8488],
  "Eastleigh South":  [-1.2814, 36.8509],
  "Mathare":          [-1.2566, 36.8575],
  "Huruma":           [-1.2610, 36.8533],
  "Pangani":          [-1.2724, 36.8351],
  "Buruburu":         [-1.2870, 36.8879],
  "Kariobangi North": [-1.2660, 36.8830],
  "Kariobangi South": [-1.2760, 36.8853],
  "Dandora":          [-1.2563, 36.9030],
  "CBD":              [-1.2921, 36.8219],
  "Westlands":        [-1.2680, 36.8100],
  "Kilimani":         [-1.2921, 36.7897],
  "Kileleshwa":       [-1.2870, 36.7792],
  "Lavington":        [-1.2962, 36.7731],
  "Upperhill":        [-1.3022, 36.8219],
  "Parklands":        [-1.2610, 36.8119],
  "Muthaiga":         [-1.2488, 36.8289],
  "Ngara":            [-1.2721, 36.8369],
  "Makadara":         [-1.2984, 36.8600],
  "Jericho":          [-1.2917, 36.8741],
  "Umoja":            [-1.3037, 36.8952],
  "Donholm":          [-1.3017, 36.8799],
  "Savannah":         [-1.3093, 36.8936],
  "Komarock":         [-1.2981, 36.9143],
  "Kayole":           [-1.2867, 36.9192],
  "Tassia":           [-1.3159, 36.8943],
  "Imara Daima":      [-1.3302, 36.8877],
  "Pipeline":         [-1.3369, 36.8895],
  "Embakasi":         [-1.3203, 36.9104],
  "Syokimau":         [-1.3653, 36.9256],
  "Athi River":       [-1.4555, 36.9894],
  "Kitengela":        [-1.4739, 36.9614],
  "Ongata Rongai":    [-1.3936, 36.7414],
  "Ngong":            [-1.3586, 36.6589],
  "Mlolongo":         [-1.3985, 36.9526],
};

const STRATEGIC_REGIONS: Record<string, string> = {
  A: "Northern Commuter Corridor",
  B: "Kasarani-Ruaraka Belt",
  C: "Inner East Urban Core",
  D: "Classic Eastlands Hub",
  E: "CBD & Inner Ring",
  F: "Greater Eastlands",
  G: "Airport & Southern Metro",
};

function resolveCentroid(area: string): [number, number] {
  if (AREA_CENTROIDS[area]) return AREA_CENTROIDS[area];
  const key = Object.keys(AREA_CENTROIDS).find(
    (k) => area.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(area.toLowerCase())
  );
  return key ? AREA_CENTROIDS[key] : [-1.286389, 36.817223];
}

// Deterministic jitter so map pins are stable across SSR requests
function deterministicJitter(id: string, base: [number, number]): [number, number] {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash << 5) - hash) + id.charCodeAt(i);
    hash |= 0;
  }
  const lat = base[0] + (((hash & 0xFF) / 255) - 0.5) * 0.006;
  const lng = base[1] + ((((hash >> 8) & 0xFF) / 255) - 0.5) * 0.006;
  return [lat, lng];
}

export function listingRowToSearchListing(row: ListingRow): SearchListing {
  const base = resolveCentroid(row.area);
  const [lat, lng] = deterministicJitter(row.id, base);
  return {
    id:               row.id,
    reference:        row.reference,
    title:            row.title,
    property_type:    row.property_type,
    status:           "vacant",   // DB query already filters for status = 'available'
    web_visible:      true,       // DB query already filters for published_at IS NOT NULL
    strategic_region: STRATEGIC_REGIONS[row.zone] ?? row.zone,
    area:             row.area,
    bedrooms:         row.bedrooms,
    bathrooms:        row.bathrooms,
    size_m2:          row.size_m2,
    rent_kes:         row.rent_kes,
    deposit_kes:      row.deposit_kes,
    features:         row.features,
    images:           row.images,
    lat,
    lng,
    published_at:     row.published_at,
  };
}
