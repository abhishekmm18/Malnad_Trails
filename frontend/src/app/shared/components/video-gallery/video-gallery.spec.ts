import { TestBed } from '@angular/core/testing';
import { MediaVideo } from '../../../core/models/media.model';
import { VideoGallery } from './video-gallery';

describe('VideoGallery', () => {
  const video: MediaVideo = {
    src: '/test-video.mp4',
    poster: { src: '/test-poster.webp', alt: 'Hill landscape', title: 'Hill landscape' },
    title: 'Trail clip',
    description: 'A guided trail drive.',
    captions: '/test-captions.vtt',
  };

  it('renders nothing without configured videos and loads only on request', () => {
    const fixture = TestBed.createComponent(VideoGallery);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('video')).toBeNull();
    expect(fixture.nativeElement.querySelector('section')).toBeNull();
    fixture.componentRef.setInput('videos', [video]);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('video')).toBeNull();
    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();
    const player: HTMLVideoElement | null = fixture.nativeElement.querySelector('video');
    expect(player?.controls).toBe(true);
    expect(player?.autoplay).toBe(false);
    expect(player?.getAttribute('preload')).toBe('none');
    expect(player?.querySelector('track')).not.toBeNull();
  });
});
