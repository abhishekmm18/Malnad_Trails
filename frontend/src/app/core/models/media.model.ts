export interface MediaImage {
  readonly src: string;
  readonly alt: string;
  readonly title: string;
  readonly author?: string;
  readonly source?: string;
  readonly license?: string;
  readonly licenseUrl?: string;
}

export interface MediaVideo {
  readonly src: string;
  readonly poster: MediaImage;
  readonly title: string;
  readonly description: string;
  readonly captions?: string;
}

export interface HeroImage extends MediaImage {
  readonly srcSet?: string;
  readonly mobilePosition?: string;
  readonly position?: string;
}
