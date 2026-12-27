import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-brand-mark',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 48 42" fill="none" aria-hidden="true">
      <circle cx="33" cy="9" r="5" fill="#D18A4B" />
      <path
        d="M2 32 16 10l9 13 6-9 15 18H2Z"
        stroke="currentColor"
        stroke-width="2.8"
        stroke-linejoin="round"
      />
      <path
        d="m10 32 9-12 7 12m-22 5h40"
        stroke="currentColor"
        stroke-width="2.3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        width: 46px;
        height: 40px;
        flex: none;
      }
      svg {
        width: 100%;
        height: 100%;
      }
    `,
  ],
})
export class BrandMark {}
