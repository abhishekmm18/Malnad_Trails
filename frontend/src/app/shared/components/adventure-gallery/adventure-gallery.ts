import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { MediaImage, MediaVideo } from '../../../core/models/media.model';

type Slide = { kind: 'image'; image: MediaImage } | { kind: 'video'; video: MediaVideo };

@Component({
  selector: 'app-adventure-gallery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './adventure-gallery.html',
  styleUrl: './adventure-gallery.css',
})
export class AdventureGallery {
  readonly images = input<readonly MediaImage[]>([]);
  readonly videos = input<readonly MediaVideo[]>([]);
  readonly illustrative = input(false);
  protected readonly slides = computed<readonly Slide[]>(() => [
    ...this.images().map(image => ({ kind: 'image' as const, image })),
    ...this.videos().map(video => ({ kind: 'video' as const, video })),
  ]);
  private readonly index = signal(0);
  protected readonly activeIndex = computed(() => Math.min(this.index(), Math.max(0, this.slides().length - 1)));
  protected readonly active = computed(() => this.slides()[this.activeIndex()]);
  protected readonly videoLoaded = signal(false);

  protected move(direction: number): void {
    const count = this.slides().length;
    if (!count) return;
    this.index.set((this.activeIndex() + direction + count) % count);
    this.videoLoaded.set(false);
  }
}
