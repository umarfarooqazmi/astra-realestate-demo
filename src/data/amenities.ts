/**
 * Amenity library. Projects reference these by key. `icon` maps to src/components/Icon.tsx.
 * Images are base paths (no extension) in /public/images/amenities — all people-free.
 */
export interface Amenity { key: string; label: string; description: string; icon: string; image?: string; imageAlt?: string }

export const amenities: Amenity[] = [
  { key: 'clubhouse', label: 'Clubhouse', description: 'Lounge, reading room and multipurpose hall for residents.', icon: 'clubhouse', image: '/images/amenities/clubhouse-01', imageAlt: 'Clubhouse lounge with leather armchairs under a curved ceiling' },
  { key: 'pool', label: 'Swimming pool', description: 'Lap pool with a separate kids’ pool and timed sessions.', icon: 'pool', image: '/images/amenities/pool-01', imageAlt: 'Still blue water of an empty lap pool with lane lines' },
  { key: 'gym', label: 'Fitness centre', description: 'Strength and cardio equipment with timed sessions.', icon: 'gym', image: '/images/amenities/gym-01', imageAlt: 'Empty gym with benches and weight racks under skylights' },
  { key: 'garden', label: 'Landscaped gardens', description: 'Native planting, shaded seating and lawns.', icon: 'garden', image: '/images/amenities/garden-01', imageAlt: 'Landscaped garden with gravel paths and clipped shrubs' },
  { key: 'kids', label: 'Kids’ play area', description: 'Soft-floor play zone in view of the seating areas.', icon: 'kids', image: '/images/amenities/play-01', imageAlt: 'Colourful empty playground with slides under a blue sky' },
  { key: 'track', label: 'Jogging track', description: 'A shaded loop around the gardens with distance markers.', icon: 'track', image: '/images/amenities/track-01', imageAlt: 'Curving garden walking track under palm trees' },
  { key: 'security', label: '24×7 security', description: 'Gated entry, CCTV surveillance and video door phones.', icon: 'security', image: '/images/amenities/security-01', imageAlt: 'Two CCTV cameras mounted on a ribbed facade' },
  { key: 'parking', label: 'Covered parking', description: 'Podium and basement parking with EV-charging provision.', icon: 'parking', image: '/images/amenities/parking-01', imageAlt: 'Well-lit underground parking level' },
  { key: 'power', label: 'Power backup', description: 'DG backup for lifts, pumps and common areas.', icon: 'power' },
  { key: 'lifts', label: 'High-speed lifts', description: 'Branded passenger and service lifts in every tower.', icon: 'lift' },
  { key: 'sky', label: 'Sky lounge', description: 'A double-height residents’ lounge high above the city.', icon: 'sky', image: '/images/amenities/clubhouse-02', imageAlt: 'Quiet lounge with tall windows looking onto trees' },
  { key: 'concierge', label: 'Concierge', description: 'Front desk for visitors, deliveries and services.', icon: 'concierge' },
  { key: 'cafe', label: 'Café & plaza', description: 'A landscaped plaza with an all-day café.', icon: 'cafe' },
];

export const getAmenity = (key: string) => amenities.find((a) => a.key === key);

/** Larger photo set for the Amenities & Lifestyle page. */
export const lifestyleSpaces = [
  { title: 'Clubhouse', body: 'Lounges, a library corner and a multipurpose hall for gatherings and celebrations.', images: ['/images/amenities/clubhouse-01', '/images/amenities/clubhouse-02'], alts: ['Clubhouse lounge with leather armchairs', 'Lounge with tall windows onto trees'] },
  { title: 'Fitness', body: 'Fully equipped gyms with strength, cardio and functional zones.', images: ['/images/amenities/gym-02', '/images/amenities/gym-04'], alts: ['Squat rack and bikes in an empty gym', 'Empty gym with machines and rubber flooring'] },
  { title: 'Pools', body: 'Lap pools with shaded decks and separate kids’ pools.', images: ['/images/amenities/pool-02', '/images/amenities/pool-01'], alts: ['Indoor lap pools under a skylit roof', 'Lane lines in clear blue water'] },
  { title: 'Gardens', body: 'Native planting, flowering borders and quiet seating.', images: ['/images/amenities/garden-02', '/images/amenities/garden-03'], alts: ['Garden path through flowering borders', 'A bench beneath a tree at sunset'] },
  { title: 'Play areas', body: 'Soft-floored play zones within sight of seating.', images: ['/images/amenities/play-02', '/images/amenities/play-03'], alts: ['Playground with slides under trees', 'A red spiral slide on a blue play floor'] },
  { title: 'Jogging track', body: 'Marked loops around the landscape for walks and runs.', images: ['/images/amenities/track-02', '/images/amenities/track-01'], alts: ['A long red running track lined with trees', 'Garden track under palm trees'] },
  { title: 'Security & parking', body: 'Gated entry, CCTV, covered parking and EV provision.', images: ['/images/amenities/security-02', '/images/amenities/parking-01'], alts: ['CCTV cameras on a concrete wall', 'Underground parking level'] },
];
