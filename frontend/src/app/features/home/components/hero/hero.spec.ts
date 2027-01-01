import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Hero } from './hero';

describe('Hero slideshow', () => {
  const photos = [
    { src: '/one.webp', alt: 'First hill', title: 'First' },
    { src: '/two.webp', alt: 'Second hill', title: 'Second' },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('keeps a single photo without showing slideshow controls', () => {
    const fixture = TestBed.createComponent(Hero);
    fixture.componentRef.setInput('images', [photos[0]]);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.hero-image')?.getAttribute('alt')).toBe('First hill');
    expect(fixture.nativeElement.querySelector('.hero-controls')).toBeNull();
  });

  it('navigates and pauses when multiple photos are supplied', () => {
    const fixture = TestBed.createComponent(Hero);
    fixture.componentRef.setInput('images', photos);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    element.querySelector<HTMLButtonElement>('[aria-label="Next photo"]')!.click();
    fixture.detectChanges();
    expect(element.querySelector('.hero-image')?.getAttribute('alt')).toBe('Second hill');
    element.querySelector<HTMLButtonElement>('[aria-label="Pause slideshow"]')!.click();
    fixture.detectChanges();
    expect(element.querySelector('[aria-label="Play slideshow"]')).not.toBeNull();
    element.querySelector<HTMLButtonElement>('[aria-label="Previous photo"]')!.click();
    fixture.detectChanges();
    expect(element.querySelector('.hero-image')?.getAttribute('alt')).toBe('First hill');
    fixture.destroy();
  });
});
