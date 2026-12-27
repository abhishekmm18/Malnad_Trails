import { TestBed } from '@angular/core/testing';
import { AdventureGallery } from './adventure-gallery';

describe('AdventureGallery', () => {
  it('navigates and wraps between images', () => {
    const fixture = TestBed.createComponent(AdventureGallery);
    fixture.componentRef.setInput('images', [
      { src: '/first.webp', alt: 'First hill', title: 'First' },
      { src: '/second.webp', alt: 'Second hill', title: 'Second' },
    ]);
    fixture.componentRef.setInput('illustrative', true);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('First hill');
    expect(element.querySelector('figcaption')?.textContent).toContain('illustrative');
    element.querySelector<HTMLButtonElement>('[aria-label="Previous media"]')?.click();
    fixture.detectChanges();
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('Second hill');
    element.querySelector<HTMLButtonElement>('[aria-label="Next media"]')?.click();
    fixture.detectChanges();
    expect(element.querySelector('img')?.getAttribute('alt')).toBe('First hill');
  });

  it('loads a video only after the user requests it', () => {
    const fixture = TestBed.createComponent(AdventureGallery);
    fixture.componentRef.setInput('videos', [{
      src: '/trail.mp4', title: 'Trail', description: 'Trail ride',
      poster: { src: '/poster.webp', alt: 'Trail poster', title: 'Poster' },
      captions: '/trail.vtt',
    }]);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('video')).toBeNull();
    element.querySelector<HTMLButtonElement>('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('video')?.controls).toBe(true);
    expect(element.querySelector('video track')).not.toBeNull();
  });
});
