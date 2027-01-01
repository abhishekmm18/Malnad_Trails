import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Navbar } from '../../shared/components/navbar/navbar';
import { Footer } from '../../shared/components/footer/footer';
import { EnquiryApi, EnquiryRequest } from './enquiry-api';
import { adventures } from '../adventures/adventures.data';

type Field = keyof EnquiryRequest;
type FieldErrors = Partial<Record<Field, string[]>>;

const phoneValidator: ValidatorFn = (control: AbstractControl) => {
  const value = String(control.value ?? '').trim();
  const digits = value.replace(/\D/g, '').length;
  return /^\+?[0-9][0-9\s-]{8,18}[0-9]$/.test(value) && digits >= 10 && digits <= 15
    ? null : { phone: true };
};

@Component({
  selector: 'app-enquiry',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, Navbar, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './enquiry.html',
  styleUrl: './enquiry.css',
})
export class Enquiry {
  private readonly builder = inject(FormBuilder);
  private readonly api = inject(EnquiryApi);
  private readonly route = inject(ActivatedRoute);
  protected readonly choices = [
    ...adventures.map(adventure => ({ id: adventure.slug, label: adventure.name })),
    { id: 'malnad-food', label: 'Authentic Malnad Food' },
    { id: 'special-malnadtrails-package', label: 'Special MalnadOfftrail Adventure Package' },
  ];
  protected readonly today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());
  private readonly initial = this.route.snapshot.queryParamMap.get('experience') ?? '';
  protected readonly selectedAdventure = adventures.find(a => a.slug === this.route.snapshot.queryParamMap.get('adventure'));
  protected readonly form = this.builder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100), Validators.pattern(/\S/)]],
    phone: ['', [Validators.required, phoneValidator]],
    experience: [this.choices.some(c => c.id === this.initial) ? this.initial : '', Validators.required],
    preferredDate: ['', [Validators.required, (control: AbstractControl) =>
      /^\d{4}-\d{2}-\d{2}$/.test(control.value) && control.value >= this.today ? null : { date: true }]],
    groupSize: [1, [Validators.required, Validators.min(1), Validators.max(100), Validators.pattern(/^\d+$/)]],
    vehicle: ['', [Validators.maxLength(100)]],
    notes: [(this.route.snapshot.queryParamMap.get('food') ?? '').slice(0, 400), [Validators.maxLength(500)]],
  });
  protected readonly sending = signal(false);
  protected readonly reference = signal('');
  protected readonly error = signal('');
  private readonly serverErrors = signal<FieldErrors>({});
  private readonly messages: Record<Field, string> = {
    name: 'Enter your name, up to 100 characters.',
    phone: 'Enter a phone number with 10 to 15 digits.',
    experience: 'Choose an experience.',
    preferredDate: 'Choose today or a future date.',
    groupSize: 'Enter a whole number from 1 to 100.',
    vehicle: 'Enter your vehicle make and model, up to 100 characters.',
    notes: 'Keep trip preferences within 500 characters.',
  };

  constructor() {
    const updateVehicle = (experience: string) => {
      const vehicle = this.form.controls.vehicle;
      vehicle.setValidators(experience === 'own-4x4'
        ? [Validators.required, Validators.pattern(/\S/), Validators.maxLength(100)]
        : [Validators.maxLength(100)]);
      vehicle.updateValueAndValidity({ emitEvent: false });
    };
    updateVehicle(this.form.controls.experience.value);
    this.form.controls.experience.valueChanges.pipe(takeUntilDestroyed()).subscribe(updateVehicle);
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.serverErrors.set({});
      this.error.set('');
    });
  }

  protected fieldError(field: Field): string | null {
    const server = this.serverErrors()[field]?.[0];
    if (server) return server;
    const control = this.form.controls[field];
    if (!control.touched || !control.invalid) return null;
    if (field === 'phone' && !String(control.value ?? '').trim()) return 'Enter your phone number.';
    return this.messages[field];
  }

  protected submit(): void {
    if (this.sending()) return;
    this.form.markAllAsTouched();
    this.serverErrors.set({});
    if (this.form.invalid) {
      this.error.set('Please check the highlighted details before submitting.');
      return;
    }
    this.error.set('');
    this.sending.set(true);
    const value = this.form.getRawValue();
    this.api.create({ ...value, vehicle: value.experience === 'own-4x4' ? value.vehicle : '' })
      .pipe(finalize(() => this.sending.set(false))).subscribe({
        next: result => this.reference.set(result.reference),
        error: (response: HttpErrorResponse) => {
          if (response.status === 400 && response.error && typeof response.error.errors === 'object') {
            const errors = response.error.errors as Record<string, unknown>;
            const fields: FieldErrors = {};
            for (const field of Object.keys(this.messages) as Field[]) {
              const messages = errors[field];
              if (Array.isArray(messages) && messages.every(m => typeof m === 'string')) fields[field] = messages;
            }
            this.serverErrors.set(fields);
            this.error.set('Please check your details and try again.');
          } else {
            this.error.set('We could not save your enquiry. Please try again later.');
          }
        },
      });
  }
}
