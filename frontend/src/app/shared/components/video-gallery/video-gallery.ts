import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MediaVideo } from '../../../core/models/media.model';

@Component({
  selector: 'app-video-gallery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './video-gallery.html',
  styleUrl: './video-gallery.css',
})
export class VideoGallery {
  readonly videos = input<readonly MediaVideo[]>([]);
  protected readonly loaded = signal<ReadonlySet<string>>(new Set());
  protected load(src: string): void {
    this.loaded.update((current) => new Set([...current, src]));
  }
}
