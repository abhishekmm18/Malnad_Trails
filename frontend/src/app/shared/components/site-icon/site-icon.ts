import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type SiteIconName =
  'arrow' | 'pin' | 'menu' | 'close' | 'compass' | 'leaf' | 'people' | 'message' | 'check';

@Component({
  selector: 'app-site-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @switch (name()) {
        @case ('arrow') {
          <path d="M4 12h15m-6-6 6 6-6 6" />
        }
        @case ('pin') {
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        }
        @case ('menu') {
          <path d="M3 7h18M3 12h18M3 17h18" />
        }
        @case ('close') {
          <path d="m6 6 12 12M18 6 6 18" />
        }
        @case ('compass') {
          <circle cx="12" cy="12" r="9" />
          <path d="m16 8-2.4 5.6L8 16l2.4-5.6L16 8Z" />
        }
        @case ('leaf') {
          <path d="M20 4c-8 0-15 2-15 10a6 6 0 0 0 6 6c8 0 10-8 9-16ZM4 21c3-5 7-9 13-12" />
        }
        @case ('people') {
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5v1" />
        }
        @case ('message') {
          <path d="M20 11a8 8 0 0 1-8 8H6l-3 2 1-5a8 8 0 1 1 16-5Z" />
          <path d="M8 11h8" />
        }
        @case ('check') {
          <path d="m5 12 5 5L20 7" />
        }
      }
    </svg>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        width: 1.25em;
        height: 1.25em;
        flex: none;
      }
      svg {
        width: 100%;
        height: 100%;
      }
    `,
  ],
})
export class SiteIcon {
  readonly name = input.required<SiteIconName>();
}
