export type ProjectStatus = 'ongoing' | 'ready-to-move' | 'upcoming' | 'completed';
export type ProjectType = 'apartment' | 'villa' | 'plot' | 'commercial' | 'office' | 'shop';
export type GalleryCategory = 'exterior' | 'interior' | 'amenities' | 'construction';

export interface FloorPlan {
  label: string; // tab label, e.g. "2 BHK"
  bhk?: number;
  carpetArea: string; // e.g. "712 sq ft"
  image: string; // path to SVG/WebP in /public
  notes?: string;
}

export interface LocationAdvantage {
  label: string;
  distance: string; // "1.2 km"
  time?: string; // "5 min"
  kind: 'station' | 'highway' | 'school' | 'hospital' | 'mall' | 'airport' | 'business' | 'metro';
}

export interface Hotspot {
  id: string;
  label: string;
  description?: string;
  /** Position in the 3D scene, in model units (the procedural site spans ~ -10..10). */
  position: [number, number, number];
  /** 0–1: how far through the 3D section the hotspot appears. */
  scrollPoint: number;
  /** id of the page section to scroll to when clicked */
  target?: string;
}

/** Shape of the procedural building used when no GLB model is supplied. */
export interface ProceduralModel {
  towers: number;
  floors: number;
  style: 'tower' | 'villa' | 'office' | 'plots' | 'slab';
  clubhouse?: boolean;
  pool?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  type: ProjectType[];
  location: { locality: string; city: string; full: string };
  configuration: string; // display, e.g. "2 & 3 BHK Residences"
  bhk: number[]; // for filters
  carpetArea: string;
  priceDisplay: string; // "Starting ₹1.45 Cr" or "Price on request"
  priceFrom?: number; // in rupees, for sort / budget filter (undefined = on request)
  possession: string; // "Dec 2027"
  possessionSort: number; // yyyymm for sorting
  rera: string;
  featured?: boolean;
  towersUnits: string;
  landArea?: string;
  overview: string;
  highlights: string[];
  amenities: string[]; // keys from data/amenities.ts
  floorPlans: FloorPlan[];
  specifications: { group: string; items: string[] }[];
  locationAdvantages: LocationAdvantage[];
  cover: string; // image base path (no extension)
  gallery: { src: string; alt: string; category: GalleryCategory }[];
  brochure?: string;
  mapEmbedUrl: string;
  directionsUrl: string;
  /** Optional .glb path in /public/models. When empty, a procedural model is generated. */
  model3D?: string;
  procedural: ProceduralModel;
  hotspots: Hotspot[];
}
