import { MediaImage, MediaVideo } from '../../core/models/media.model';

export interface Adventure {
  readonly slug: string;
  readonly name: string;
  readonly location: string;
  readonly description: string;
  readonly images: readonly MediaImage[];
  readonly videos: readonly MediaVideo[];
  readonly imageIsIllustrative: boolean;
  readonly maxSeatedPassengers?: number;
  readonly basePrice: number;
  readonly discountedPrice?: number;
  readonly maxPrice?: number;
  readonly priceGroupSize?: string;
  readonly ownVehicle?: boolean;
  readonly pickupGroupSize?: number;
  readonly highlights: readonly string[];
  readonly itinerary: readonly { title: string; description: string }[];
}

export const adventures: readonly Adventure[] = [
  {
    slug: 'gavi-betta',
    name: 'Gavi Betta Jeep Adventure',
    location: 'Sakleshpur, Karnataka',
    description: 'Ride up to the hilltop, take in the views and spend some quiet time exploring Balancing Rock.',
    images: [
      { src: 'media/gavi-betta/balancing-rock.webp', alt: 'Balancing Rock surrounded by green forest at Gavi Betta', title: 'Balancing Rock' },
      { src: 'media/gavi-betta/hilltop.webp', alt: 'Riders and motorcycles on a misty hilltop', title: 'Hilltop views' },
    ],
    videos: [
      {
        src: 'media/gavi-betta/misty-jeep.mp4',
        poster: { src: 'media/gavi-betta/misty-jeep.jpg', alt: 'A jeep on a misty green hillside', title: 'Jeep in the mist' },
        title: 'Jeep in the mist',
        description: 'A jeep on a misty hillside.',
      },
      {
        src: 'media/gavi-betta/trail-drive.mp4',
        poster: { src: 'media/gavi-betta/trail-drive.jpg', alt: 'A red dirt trail viewed from a vehicle', title: 'Trail drive' },
        title: 'Trail drive',
        description: 'A view along the dirt trail from a vehicle.',
      },
    ],
    imageIsIllustrative: false,
    maxSeatedPassengers: 7,
    pickupGroupSize: 12,
    basePrice: 3499,
    discountedPrice: 3199,
    highlights: ['Private jeep ride', 'Hilltop views', 'Balancing Rock', '30–45 minutes of private time'],
    itinerary: [
      { title: 'Meet at base camp', description: 'Start the jeep ride from the agreed base camp. Resort pickup can be arranged during enquiry.' },
      { title: 'Ride to Gavi Betta', description: 'Travel by jeep towards the hilltop and enjoy the surrounding landscape.' },
      { title: 'Views and Balancing Rock', description: 'Explore the scenic viewpoint and Balancing Rock where access is permitted.' },
      { title: 'Time to explore', description: 'Spend around 30–45 minutes of private time at the viewpoint, subject to local conditions.' },
      { title: 'Return journey', description: 'Ride back to the agreed base camp or resort pickup point.' },
    ],
  },
  {
    slug: 'hidden-peaks',
    name: 'Hidden Peaks Jeep Adventure',
    location: 'Malnad region',
    description: 'Explore lesser-known hill viewpoints and mountain trails on a guided jeep ride. The route and price depend on the destination.',
    images: [
      { src: 'media/hidden-peaks/jeep-trail.webp', alt: 'A black jeep on a rocky trail among green hills', title: 'Jeep on a hill trail' },
      { src: 'media/hidden-peaks/img_1962.webp', alt: 'A red jeep overlooking mist-covered green hills', title: 'Jeep at the hilltop' },
      { src: 'media/hidden-peaks/img_3646.webp', alt: 'Layers of misty hills beneath a soft evening sky', title: 'Misty mountain views' },
    ],
    videos: [],
    imageIsIllustrative: false,
    maxSeatedPassengers: 7,
    basePrice: 2999,
    maxPrice: 4499,
    priceGroupSize: '6–7 passengers',
    highlights: ['Guided jeep ride', 'Hidden hill viewpoints', 'Mountain scenery', 'Route chosen during enquiry'],
    itinerary: [
      { title: 'Choose a destination', description: 'Discuss the available hill routes and confirm the price with the local operator.' },
      { title: 'Explore by jeep', description: 'Travel to the agreed viewpoints by jeep, subject to weather and access permissions.' },
      { title: 'Return journey', description: 'Return to the meeting point agreed during your enquiry.' },
    ],
  },
  {
    slug: 'own-4x4',
    name: 'Own 4x4 Trail Adventure',
    location: 'Malnad region',
    description: 'Bring your own 4x4 and explore Malnad trails with a local guide. Route and duration are agreed during enquiry.',
    images: [
      { src: 'media/own-4x4/4x4-convoy.jpg', alt: 'A convoy of 4x4 vehicles on a forest trail', title: '4x4 trail convoy' },
      { src: 'media/own-4x4/forest-convoy.webp', alt: '4x4 vehicles lined up on a wet forest road', title: 'Forest convoy' },
      { src: 'media/own-4x4/hilltop-gathering.webp', alt: '4x4 vehicles and people gathered on a grassy hill trail', title: 'Hilltop gathering' },
      { src: 'media/own-4x4/mountain-trail.webp', alt: 'A red 4x4 and other vehicles on a grassy mountain trail', title: 'Mountain trail' },
      { src: 'media/own-4x4/river-crossing.webp', alt: 'Three 4x4 vehicles in a forest stream', title: 'Forest stream' },
    ],
    videos: [],
    imageIsIllustrative: false,
    ownVehicle: true,
    basePrice: 1999,
    highlights: ['Bring your own 4x4', 'Locally guided trail', 'We carry ropes and a machete', 'Towing and other expenses charged at actual cost'],
    itinerary: [
      { title: 'Plan your trail', description: 'Confirm the destination, duration and vehicle eligibility during enquiry.' },
      { title: 'Meet your guide', description: 'Meet at the agreed point before starting the guided trail.' },
      { title: 'Explore and return', description: 'Follow the agreed route, subject to weather and local access permissions, and return to the meeting point.' },
    ],
  },
];
