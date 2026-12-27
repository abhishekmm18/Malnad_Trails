import { MediaImage } from './media.model';

export interface Experience {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly details: string;
  readonly photo: MediaImage;
}
