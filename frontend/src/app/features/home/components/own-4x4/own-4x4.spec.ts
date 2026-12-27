import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Own4x4 } from './own-4x4';

describe('Own4x4', () => {
  it('links to the 4x4 enquiry', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Own4x4);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('a')?.getAttribute('href')).toContain('experience=own-4x4');
  });
});
