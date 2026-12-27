import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../../app.routes';

describe('Home page', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('renders the four experience links', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    const page = harness.routeNativeElement;
    expect(page?.querySelector('h1')?.textContent).toContain('Beyond the Roads.');
    expect(page?.querySelectorAll('app-experience-card').length).toBe(4);
    expect(page?.querySelector('app-experience-card a')?.getAttribute('href')).toContain(
      'experience=jeep-adventures',
    );
  });

  it('shows the selected experience and ignores unknown IDs', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/?experience=jeep-adventures#experience-details');
    expect(harness.routeNativeElement?.querySelector('#detail-title')?.textContent).toContain(
      'Jeep Adventures',
    );
    await harness.navigateByUrl('/?experience=unknown#experience-details');
    expect(harness.routeNativeElement?.querySelector('#detail-title')).toBeNull();
  });

  it('opens and closes mobile navigation', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    const toggle = harness.routeNativeElement?.querySelector<HTMLButtonElement>('.menu-toggle');
    expect(toggle?.getAttribute('aria-expanded')).toBe('false');
    toggle?.click();
    harness.detectChanges();
    expect(toggle?.getAttribute('aria-expanded')).toBe('true');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    harness.detectChanges();
    expect(toggle?.getAttribute('aria-expanded')).toBe('false');
  });
});
