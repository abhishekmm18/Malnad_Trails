import {
  afterNextRender, ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, DestroyRef,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { heroImages } from '../../../../core/config/media.config';
import { HeroImage } from '../../../../core/models/media.model';
import { SiteIcon } from '../../../../shared/components/site-icon/site-icon';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, SiteIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  readonly images = input<readonly HeroImage[]>(heroImages);
  private readonly destroy = inject(DestroyRef);
  private readonly ready = signal(false);
  private readonly reducedMotion = signal(false);
  private readonly manualPlay = signal(false);
  private readonly paused = signal(false);
  protected readonly index = signal(0);
  protected readonly stopped = computed(() => this.paused() || (this.reducedMotion() && !this.manualPlay()));
  protected readonly photo = computed(() => this.images()[this.index()] ?? this.images()[0] ?? heroImages[0]);

  constructor() {
    afterNextRender(() => {
      const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
      if (preference) {
        const update = () => {
          this.reducedMotion.set(preference.matches);
          this.manualPlay.set(false);
        };
        update();
        preference.addEventListener('change', update);
        this.destroy.onDestroy(() => preference.removeEventListener('change', update));
      }
      this.ready.set(true);
    });

    effect(onCleanup => {
      const images = this.images();
      const index = this.index();
      if (!this.ready() || this.stopped() || images.length < 2) return;
      const next = (index + 1) % images.length;
      const preload = new Image();
      if (images[next].srcSet) {
        preload.sizes = '100vw';
        preload.srcset = images[next].srcSet!;
      }
      preload.src = images[next].src;
      const timer = window.setTimeout(() => this.index.set(next), 6000);
      onCleanup(() => window.clearTimeout(timer));
    });
  }

  protected move(direction: number): void {
    const count = this.images().length;
    if (count > 1) this.index.set((this.index() + direction + count) % count);
  }

  protected toggleRotation(): void {
    if (this.stopped()) {
      this.manualPlay.set(true);
      this.paused.set(false);
    } else {
      this.paused.set(true);
    }
  }
}
