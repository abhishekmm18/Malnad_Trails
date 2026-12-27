import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-brand-mark',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<img src="assets/media/images/branding/malnadtrails-emblem.webp" alt="" width="48" height="48" />`,
  styles: [`
    :host { display: inline-flex; width: 48px; height: 48px; flex: none; }
    img { display: block; width: 100%; height: 100%; object-fit: contain; }
  `],
})
export class BrandMark {}
