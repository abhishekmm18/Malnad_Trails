import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-own-4x4',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './own-4x4.html',
  styleUrl: './own-4x4.css',
})
export class Own4x4 {
  private readonly builder = inject(FormBuilder);
  protected readonly open = signal(false);
  protected readonly summary = signal('');
  protected readonly benefits = [
    'Guided off-road routes',
    'Local trail knowledge',
    'Scenic destinations',
    'Experiences for eligible 4x4 vehicles',
    'Group and private trip enquiries',
  ];
  protected readonly form = this.builder.nonNullable.group({
    vehicle: ['', [Validators.required, Validators.maxLength(100)]],
    groupSize: [1, [Validators.required, Validators.min(1), Validators.max(100), Validators.pattern(/^\d+$/)]],
    date: [''],
    notes: ['', Validators.maxLength(500)],
  });

  protected prepare(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.summary.set([
      'MalnadTrails 4x4 adventure enquiry',
      'Vehicle: ' + value.vehicle.trim(),
      'Group size: ' + value.groupSize,
      'Preferred date: ' + (value.date || 'Flexible'),
      'Trip preferences: ' + (value.notes.trim() || 'To discuss'),
      'Please confirm vehicle eligibility, route permissions and pricing.',
    ].join('\n'));
  }

  protected clearSummary(): void {
    this.summary.set('');
  }
}
