import { projects } from './projects';
import type { GalleryCategory } from '../types';

export interface GalleryItem { src: string; alt: string; category: GalleryCategory; project?: string }

/** Gallery items not tied to a single project (interiors, amenities, construction). Representative images. */
const general: GalleryItem[] = [
  { src: '/images/interiors/living-01', alt: 'Empty bright living room with oak floors', category: 'interior' },
  { src: '/images/interiors/living-02', alt: 'Double-height living room with glass doors to a courtyard', category: 'interior' },
  { src: '/images/interiors/living-03', alt: 'Empty open-plan living area with white walls', category: 'interior' },
  { src: '/images/interiors/living-04', alt: 'Living room with a bay window and dark wood floor', category: 'interior' },
  { src: '/images/interiors/kitchen-01', alt: 'Kitchen with island and grey cabinets', category: 'interior' },
  { src: '/images/interiors/kitchen-02', alt: 'Galley kitchen with stainless-steel appliances', category: 'interior' },
  { src: '/images/interiors/kitchen-03', alt: 'Open kitchen along an empty living space', category: 'interior' },
  { src: '/images/interiors/kitchen-04', alt: 'White kitchen with black hardware', category: 'interior' },
  { src: '/images/interiors/bedroom-01', alt: 'Bedroom with timber bed and warm wall lights', category: 'interior' },
  { src: '/images/interiors/bedroom-02', alt: 'Minimal white bedroom corner with a wall lamp', category: 'interior' },
  { src: '/images/amenities/clubhouse-01', alt: 'Clubhouse lounge with armchairs', category: 'amenities' },
  { src: '/images/amenities/pool-02', alt: 'Indoor lap pools', category: 'amenities' },
  { src: '/images/amenities/gym-03', alt: 'Gym with dumbbell racks and benches', category: 'amenities' },
  { src: '/images/amenities/garden-01', alt: 'Landscaped garden with gravel paths', category: 'amenities' },
  { src: '/images/amenities/play-02', alt: 'Playground among trees', category: 'amenities' },
  { src: '/images/amenities/track-02', alt: 'Tree-lined running track', category: 'amenities' },
  { src: '/images/gallery/construction-01', alt: 'Tower cranes beside a building under construction', category: 'construction', project: 'astra-solace' },
  { src: '/images/gallery/construction-03', alt: 'Formwork and materials on an early-stage site', category: 'construction', project: 'astra-meridian' },
];

export const galleryItems: GalleryItem[] = [
  ...projects.flatMap((p) => p.gallery.map((g) => ({ ...g, project: p.slug }))),
  ...general,
];
