import { MediaImage, MediaVideo } from '../models/media.model';

const root = 'assets/media';
const hero: MediaImage = {
  src: `${root}/images/hero/malnad-hills-new.webp`,
  alt: 'A red jeep on a trail through lush green hills beneath a misty sky',
  title: 'Malnad jeep adventure',
};

export const media = {
  images: {
    hero,
    jeep: hero,
    scenic: {
      src: `${root}/images/scenic-views/western-ghats.jpg`,
      alt: 'Green hills and forest in the Western Ghats near Sakleshpur',
      title: 'Hues of Green at the Western Ghats',
      author: 'Rakdept',
      source: 'https://commons.wikimedia.org/wiki/File:Hues_of_Green_at_the_Western_Ghats.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    nature: {
      src: `${root}/images/nature-escapes/shola-forest.jpg`,
      alt: 'Montane shola forest near Sakleshpur and Mudigere',
      title: 'Shola forests',
      author: 'L. Shyamal',
      source: 'https://commons.wikimedia.org/wiki/File:Shola_forests.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    coffee: {
      src: `${root}/images/coffee-estates/coffee-estate.jpg`,
      alt: 'A landscape of shade coffee plantations in Chikmagalur',
      title: 'Shade coffee plantation landscape Chikmagalur',
      author: 'Anand Osuri',
      source: 'https://commons.wikimedia.org/wiki/File:Shade_coffee_plantation_landscape_Chikmagalur.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    agani: {
      src: `${root}/images/destinations/agani-peak.jpg`,
      alt: 'Layered green hills viewed from Agani Peak, Sakleshpur',
      title: 'View from Agani peak, Sakleshpur (2)',
      author: 'Shanmugamp7',
      source: 'https://commons.wikimedia.org/wiki/File:View_from_Agani_peak,_Sakleshpur_(2).jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    plantationRoad: {
      src: `${root}/images/destinations/plantation-road.jpg`,
      alt: 'A dirt track through a shaded plantation in Coorg',
      title: 'Plantation road Coorg Karnataka',
      author: 'Dcrjsr',
      source: 'https://commons.wikimedia.org/wiki/File:Plantation_road_Coorg_Karnataka.jpg',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    },
  },
  videos: [] as readonly MediaVideo[],
} satisfies { images: Record<string, MediaImage>; videos: readonly MediaVideo[] };

export const creditedImages = Object.values(media.images).filter(
  (image): image is typeof image & Required<Pick<MediaImage, 'author' | 'source' | 'license' | 'licenseUrl'>> =>
    Boolean(image.author && image.source && image.license && image.licenseUrl),
);
