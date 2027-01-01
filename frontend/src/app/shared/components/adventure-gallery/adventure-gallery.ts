import { ChangeDetectionStrategy, Component, computed, ElementRef, input, signal, viewChild } from '@angular/core';
import { MediaImage, MediaVideo } from '../../../core/models/media.model';

type Slide = { kind: 'image'; image: MediaImage } | { kind: 'video'; video: MediaVideo };
type IndexedSlide = { slide: Slide; index: number };

@Component({
  selector: 'app-adventure-gallery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './adventure-gallery.html',
  styleUrls: ['./adventure-gallery.css', './adventure-video-player.css'],
})
export class AdventureGallery {
  readonly images = input<readonly MediaImage[]>([]);
  readonly videos = input<readonly MediaVideo[]>([]);
  readonly illustrative = input(false);
  private readonly viewer = viewChild.required<ElementRef<HTMLDialogElement>>('viewer');
  private readonly player = viewChild<ElementRef<HTMLVideoElement>>('player');
  private readonly playerShell = viewChild<ElementRef<HTMLElement>>('playerShell');
  private readonly featuredIndex = signal(0);
  protected readonly selectedIndex = signal(0);
  protected readonly playing = signal(false);
  protected readonly fullscreenNotice = signal('');
  protected readonly isPlaying = signal(false);
  protected readonly elapsed = signal(0);
  protected readonly duration = signal(0);
  protected readonly isFullscreen = signal(false);
  private opener: HTMLElement | null = null;
  protected readonly isOpen = signal(false);
  private touchStartX = 0;
  private suppressClick = false;

  protected readonly slides = computed<readonly Slide[]>(() => [
    ...this.images().map(image => ({ kind: 'image' as const, image })),
    ...this.videos().map(video => ({ kind: 'video' as const, video })),
  ]);
  protected readonly featured = computed(() => this.slides()[this.featuredIndex()] ?? this.slides()[0]);
  protected readonly otherTiles = computed<readonly IndexedSlide[]>(() =>
    this.slides().map((slide, index) => ({ slide, index }))
      .filter(item => item.index !== this.featuredIndex()).slice(0, 2));
  protected readonly selected = computed(() => this.slides()[this.selectedIndex()]);

  protected poster(slide: Slide): MediaImage {
    return slide.kind === 'image' ? slide.image : slide.video.poster;
  }

  protected title(slide: Slide): string {
    return slide.kind === 'image' ? slide.image.title : slide.video.title;
  }

  protected open(index: number, event: MouseEvent): void {
    if (this.suppressClick) return;
    this.opener = event.currentTarget as HTMLElement;
    this.select(index);
    this.isOpen.set(true);
    this.viewer().nativeElement.showModal();
  }

  protected select(index: number): void {
    this.selectedIndex.set(index);
    this.playing.set(false);
    this.fullscreenNotice.set('');
  }

  protected play(): void {
    this.playing.set(true);
    requestAnimationFrame(() => this.player()?.nativeElement.focus());
  }

  protected backToGallery(): void {
    this.playing.set(false);
    this.isFullscreen.set(false);
    this.fullscreenNotice.set('');
    requestAnimationFrame(() => this.viewer().nativeElement.querySelector<HTMLButtonElement>('.stage-play')?.focus());
  }

  protected updatePlayback(): void {
    const video = this.player()?.nativeElement;
    if (!video) return;
    video.muted = true;
    this.isPlaying.set(!video.paused && !video.ended);
    this.elapsed.set(Number.isFinite(video.currentTime) ? video.currentTime : 0);
    this.duration.set(Number.isFinite(video.duration) ? video.duration : 0);
  }

  protected async togglePlayback(): Promise<void> {
    const video = this.player()?.nativeElement;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
      } catch {
        this.fullscreenNotice.set('Video playback could not start. Please try again.');
      }
    } else {
      video.pause();
    }
  }

  protected seek(event: Event): void {
    const video = this.player()?.nativeElement;
    if (!video || !Number.isFinite(video.duration)) return;
    video.currentTime = Math.min(video.duration, Math.max(0, Number((event.target as HTMLInputElement).value)));
    this.elapsed.set(video.currentTime);
  }

  protected formatTime(seconds: number): string {
    const whole = Math.max(0, Math.floor(seconds));
    return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
  }

  protected syncFullscreen(): void {
    this.isFullscreen.set(document.fullscreenElement === this.playerShell()?.nativeElement);
  }

  protected async fullscreen(): Promise<void> {
    const video = this.player()?.nativeElement as
      (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | undefined;
    const shell = this.playerShell()?.nativeElement;
    if (!video || !shell) return;
    if (document.fullscreenElement === shell) {
      await document.exitFullscreen();
      return;
    }
    if (shell.requestFullscreen) {
      try {
        await shell.requestFullscreen();
        return;
      } catch {
        // Mobile Safari can use the native video fullscreen API.
      }
    }
    if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
      return;
    }
    this.fullscreenNotice.set('Full-screen playback is unavailable in this browser.');
  }

  protected close(): void {
    this.viewer().nativeElement.close();
  }

  protected onClose(): void {
    this.playing.set(false);
    this.isFullscreen.set(false);
    this.fullscreenNotice.set('');
    this.isOpen.set(false);
    this.opener?.focus();
    this.opener = null;
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.viewer().nativeElement) this.close();
  }

  protected moveFeatured(direction: number): void {
    const count = this.slides().length;
    if (count) this.featuredIndex.set((this.featuredIndex() + direction + count) % count);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (this.playing() || event.target instanceof HTMLVideoElement || this.slides().length < 2) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const direction = event.key === 'ArrowLeft' ? -1 : 1;
    this.select((this.selectedIndex() + direction + this.slides().length) % this.slides().length);
  }

  protected startTouch(event: TouchEvent): void {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  protected endTouch(event: TouchEvent, inViewer: boolean): void {
    if (this.playing() || event.target instanceof HTMLVideoElement) return;
    const distance = this.touchStartX - event.changedTouches[0].screenX;
    if (Math.abs(distance) < 50) return;
    const direction = distance > 0 ? 1 : -1;
    if (inViewer && this.slides().length) {
      this.select((this.selectedIndex() + direction + this.slides().length) % this.slides().length);
    } else {
      this.moveFeatured(direction);
      this.suppressClick = true;
      setTimeout(() => { this.suppressClick = false; }, 350);
    }
  }
}
