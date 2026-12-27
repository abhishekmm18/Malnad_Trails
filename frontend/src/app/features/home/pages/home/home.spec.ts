import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../../app.routes';

describe('Home page', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('shows Gavi Betta and opens its details', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Beyond the Roads.');
    expect(harness.routeNativeElement?.querySelector('app-adventure-list a')?.getAttribute('href')).toContain('/adventures/gavi-betta');
    await harness.navigateByUrl('/adventures/gavi-betta');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Gavi Betta');
    expect(harness.routeNativeElement?.querySelector('.price-panel')?.textContent).toContain('whole jeep');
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
