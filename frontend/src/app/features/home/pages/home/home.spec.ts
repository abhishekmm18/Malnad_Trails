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
    const gaviCard = harness.routeNativeElement?.querySelector('.adventure-card');
    expect(gaviCard?.querySelector('a.photo')?.getAttribute('href')).toContain('/adventures/gavi-betta');
    expect(gaviCard?.textContent).toContain('3,499');
    expect(gaviCard?.textContent).toContain('3,199');
    expect(gaviCard?.querySelector('del')?.textContent).toContain('3,499');
    await harness.navigateByUrl('/adventures/gavi-betta');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Gavi Betta');
    expect(harness.routeNativeElement?.querySelector('.price-panel')?.textContent).toContain('whole jeep');
  });

  it('shows Hidden Peaks pricing and links to its enquiry', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    const card = Array.from(harness.routeNativeElement!.querySelectorAll('.adventure-card'))
      .find(item => item.textContent?.includes('Hidden Peaks Jeep Adventure'))!;
    expect(card.textContent).toContain('2,999');
    expect(card.textContent).toContain('4,499');
    expect(card.textContent).toContain('6–7 passengers');
    expect(card.querySelector('a.photo')?.getAttribute('href')).toContain('/adventures/hidden-peaks');
    await harness.navigateByUrl('/adventures/hidden-peaks');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Hidden Peaks');
    expect(harness.routeNativeElement?.querySelector('.price-panel a')?.getAttribute('href'))
      .toContain('experience=hidden-peaks');
  });

  it('opens the own 4x4 trail and its enquiry with the starting price', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    const card = Array.from(harness.routeNativeElement!.querySelectorAll('.adventure-card'))
      .find(item => item.textContent?.includes('Own 4x4 Trail Adventure'))!;
    expect(card.textContent).toContain('1,999');
    expect(card.querySelector('a.photo')?.getAttribute('href')).toContain('/adventures/own-4x4');
    await harness.navigateByUrl('/adventures/own-4x4');
    expect(harness.routeNativeElement?.querySelector('.price-panel')?.textContent).toContain('actual cost');
    expect(harness.routeNativeElement?.querySelector('.price-panel a')?.getAttribute('href'))
      .toContain('experience=own-4x4');
    expect(harness.routeNativeElement?.textContent).toContain('We carry ropes and a machete');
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
