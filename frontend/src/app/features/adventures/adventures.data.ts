import { media } from '../../core/config/media.config';
import { MediaImage, MediaVideo } from '../../core/models/media.model';

export interface Adventure {
  readonly slug: string;
  readonly name: string;
  readonly location: string;
  readonly description: string;
  readonly images: readonly MediaImage[];
  readonly videos: readonly MediaVideo[];
  readonly imageIsIllustrative: boolean;
  readonly maxSeatedPassengers: number;
  readonly basePrice: number;
  readonly discountedPrice?: number;
  readonly highlights: readonly string[];
  readonly itinerary: readonly { title: string; description: string }[];
}

export const adventures: readonly Adventure[] = [
  {
    slug: 'gavi-betta',
    name: 'Gavi Betta Jeep Adventure',
    location: 'Sakleshpur, Karnataka',
    description: 'Ride up to the hilltop, take in the views and spend some quiet time exploring Balancing Rock.',
    images: [media.images.hero],
    videos: [],
    imageIsIllustrative: true,
    maxSeatedPassengers: 7,
    basePrice: 3500,
    discountedPrice: 3200,
    highlights: ['Private jeep ride', 'Hilltop views', 'Balancing Rock', '30–45 minutes of private time'],
    itinerary: [
      { title: 'Meet at base camp', description: 'Start the jeep ride from the agreed base camp. Resort pickup can be arranged during enquiry.' },
      { title: 'Ride to Gavi Betta', description: 'Travel by jeep towards the hilltop and enjoy the surrounding landscape.' },
      { title: 'Views and Balancing Rock', description: 'Explore the scenic viewpoint and Balancing Rock where access is permitted.' },
      { title: 'Time to explore', description: 'Spend around 30–45 minutes of private time at the viewpoint, subject to local conditions.' },
      { title: 'Return journey', description: 'Ride back to the agreed base camp or resort pickup point.' },
    ],
  },
];
