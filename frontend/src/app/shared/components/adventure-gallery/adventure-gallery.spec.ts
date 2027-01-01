import { TestBed } from '@angular/core/testing';
import { AdventureGallery } from './adventure-gallery';

describe('AdventureGallery', () => {
  const images = [
    { src: '/first.webp', alt: 'First hill', title: 'First' },
    { src: '/second.webp', alt: 'Second hill', title: 'Second' },
  ];
  const videos = [{
    src: '/trail.mp4', title: 'Trail', description: 'Trail ride',
    poster: { src: '/poster.webp', alt: 'Trail poster', title: 'Poster' },
    captions: '/trail.vtt',
  }];

  function setup() {
    const fixture = TestBed.createComponent(AdventureGallery);
    fixture.componentRef.setInput('images', images);
    fixture.componentRef.setInput('videos', videos);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const dialog = element.querySelector('dialog')!;
    Object.defineProperty(dialog, 'showModal', { value: () => dialog.setAttribute('open', '') });
    Object.defineProperty(dialog, 'close', { value: () => {
      dialog.removeAttribute('open');
      dialog.dispatchEvent(new Event('close'));
    } });
    return { fixture, element, dialog };
  }

  it('shows a grid and opens the full gallery with all thumbnails', () => {
    const { fixture, element, dialog } = setup();
    expect(element.querySelectorAll('.mosaic .tile').length).toBe(3);
    element.querySelector<HTMLButtonElement>('.view-all')!.click();
    fixture.detectChanges();
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(dialog.querySelectorAll('.thumbnail').length).toBe(3);
    expect(dialog.querySelector('.stage img')?.getAttribute('alt')).toBe('First hill');
    dialog.querySelector<HTMLButtonElement>('.close')!.click();
    fixture.detectChanges();
    expect(dialog.hasAttribute('open')).toBe(false);
    expect(dialog.querySelector('.stage')).toBeNull();
  });

  it('navigates and wraps in the viewer with keyboard arrows', () => {
    const { fixture, element, dialog } = setup();
    element.querySelector<HTMLButtonElement>('.view-all')!.click();
    fixture.detectChanges();
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    fixture.detectChanges();
    expect(dialog.querySelector('.stage-play')).not.toBeNull();
    dialog.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(dialog.querySelector('.stage img')?.getAttribute('alt')).toBe('First hill');
  });

  it('loads a video only after the visitor selects play', () => {
    const { fixture, element, dialog } = setup();
    element.querySelector<HTMLButtonElement>('[aria-label="Open Trail"]')!.click();
    fixture.detectChanges();
    expect(dialog.querySelector('video')).toBeNull();
    dialog.querySelector<HTMLButtonElement>('.stage-play')!.click();
    fixture.detectChanges();
    expect(dialog.querySelector('video')?.controls).toBe(false);
    expect(dialog.querySelector('video')?.muted).toBe(true);
    expect(dialog.querySelector('.playback-controls input[type="range"]')).not.toBeNull();
    expect(dialog.querySelector('.playback-controls')?.textContent).not.toMatch(/mute|volume|sound/i);
    expect(dialog.querySelector('video track')).not.toBeNull();
    expect(dialog.querySelector('.viewer-content')?.classList.contains('video-mode')).toBe(true);
    expect(dialog.querySelector('.thumbnails')).toBeNull();
    dialog.querySelector<HTMLButtonElement>('.header-actions button')!.click();
    fixture.detectChanges();
    expect(dialog.querySelector('video')).toBeNull();
    expect(dialog.querySelector('.thumbnails')).not.toBeNull();
    dialog.querySelector<HTMLButtonElement>('[aria-label="Show First"]')!.click();
    fixture.detectChanges();
    expect(dialog.querySelector('.stage img')?.getAttribute('alt')).toBe('First hill');
  });

  it('cycles the featured media for mobile navigation', () => {
    const { fixture, element } = setup();
    element.querySelector<HTMLButtonElement>('.mobile-controls [aria-label="Next media"]')!.click();
    fixture.detectChanges();
    expect(element.querySelector('.featured-tile')?.getAttribute('aria-label')).toBe('Open Second');
  });
});
