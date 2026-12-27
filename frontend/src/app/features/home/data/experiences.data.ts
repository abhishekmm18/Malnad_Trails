import { media } from '../../../core/config/media.config';
import { Experience } from '../../../core/models/experience.model';

export const experiences: readonly Experience[] = [
  {
    id: 'jeep-adventures',
    title: 'Jeep Adventures',
    description: 'Join a guided jeep ride through suitable off-road trails.',
    details:
      'A jeep experience is a way to explore the region’s rugged terrain. Discuss the route, access conditions and suitability with a local operator before planning your trip.',
    photo: media.images.jeep,
  },
  {
    id: 'scenic-viewpoints',
    title: 'Scenic Viewpoints',
    description: 'Take in sweeping hill views across the Western Ghats.',
    details:
      'Explore hilltop viewpoints and forested landscapes. Ask a local operator about access, weather and the best way to reach a viewpoint on your visit.',
    photo: media.images.scenic,
  },
  {
    id: 'coffee-estate-trails',
    title: 'Coffee Estate Experiences',
    description: 'Discover the shaded landscapes behind the region’s coffee estates.',
    details:
      'Coffee grows among shade trees across the region. Estate access depends on the property, so arrange permission and any guided visit with the estate or operator.',
    photo: media.images.coffee,
  },
  {
    id: 'nature-escapes',
    title: 'Nature Escapes',
    description: 'Slow down among forest landscapes and lush green hills.',
    details:
      'Spend time observing the region’s varied landscapes. Check local access rules and seasonal conditions before setting out, and leave no trace.',
    photo: media.images.nature,
  },
];
