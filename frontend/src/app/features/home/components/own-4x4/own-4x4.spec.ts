import { TestBed } from '@angular/core/testing';
import { Own4x4 } from './own-4x4';

describe('Own4x4', () => {
  it('prepares a summary after a valid enquiry', () => {
    const fixture = TestBed.createComponent(Own4x4);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    element.querySelector<HTMLButtonElement>('button')?.click();
    fixture.detectChanges();
    const vehicle = element.querySelector<HTMLInputElement>('input[formControlName="vehicle"]');
    if (!vehicle) throw new Error('Vehicle field not found');
    vehicle.value = 'Mahindra Thar';
    vehicle.dispatchEvent(new Event('input'));
    element.querySelector('form')?.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(element.querySelector<HTMLTextAreaElement>('.summary textarea')?.value).toContain('Mahindra Thar');
  });
});
