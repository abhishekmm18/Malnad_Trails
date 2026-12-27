import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { Enquiry } from './enquiry';

describe('Enquiry', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]), provideHttpClient(), provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: { get: () => 'own-4x4' } } } },
      ],
    });
  });

  function setup() {
    const fixture = TestBed.createComponent(Enquiry);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    const fill = (field: string, value: string) => {
      const input = element.querySelector<HTMLInputElement>('[formControlName="' + field + '"]');
      if (!input) throw new Error('Missing field ' + field);
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    const submit = () => {
      element.querySelector('form')!.dispatchEvent(new Event('submit'));
      fixture.detectChanges();
    };
    const fillValid = () => {
      fill('name', 'Asha');
      fill('phone', '9876543210');
      fill('preferredDate', '2099-01-01');
      fill('vehicle', 'Mahindra Thar');
    };
    return { fixture, element, fill, submit, fillValid, http: TestBed.inject(HttpTestingController) };
  }

  it('submits a 4x4 enquiry and displays the reference', () => {
    const { fixture, element, submit, fillValid, http } = setup();
    fillValid();
    submit();
    const request = http.expectOne(r => r.url.endsWith('/enquiries'));
    expect(request.request.body.experience).toBe('own-4x4');
    request.flush({ reference: 'MT-7K9P4X2DAB' });
    fixture.detectChanges();
    expect(element.textContent).toContain('MT-7K9P4X2DAB');
    http.verify();
  });

  it('shows field errors and prevents invalid submissions', () => {
    const { element, fill, submit, http } = setup();
    fill('phone', '12345');
    submit();
    expect(element.querySelector('#phone-error')?.textContent).toContain('10 to 15 digits');
    expect(element.querySelector('#vehicle-error')).not.toBeNull();
    http.expectNone(r => r.url.endsWith('/enquiries'));
    http.verify();
  });

  it('shows API validation errors beside the relevant field', () => {
    const { fixture, element, submit, fillValid, http } = setup();
    fillValid();
    submit();
    http.expectOne(r => r.url.endsWith('/enquiries'))
      .flush({ errors: { phone: ['Please check this number.'] } }, { status: 400, statusText: 'Bad Request' });
    fixture.detectChanges();
    expect(element.querySelector('#phone-error')?.textContent).toContain('Please check this number.');
    http.verify();
  });

  it('marks required fields and leaves trip preferences optional', () => {
    const { element, fixture } = setup();
    for (const id of ['name', 'phone', 'experience', 'date', 'group', 'vehicle']) {
      expect(element.querySelector('label[for="' + id + '"] .required-mark')?.textContent).toBe('*');
    }
    expect(element.querySelector('label[for="notes"] .required-mark')).toBeNull();
    fixture.destroy();
  });

  it('asks for the phone number when it is empty', () => {
    const { element, submit, http } = setup();
    submit();
    expect(element.querySelector('#phone-error')?.textContent).toContain('Enter your phone number.');
    http.verify();
  });
});
