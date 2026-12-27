import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Navbar } from '../../shared/components/navbar/navbar';
import { Footer } from '../../shared/components/footer/footer';
import { AdventureGallery } from '../../shared/components/adventure-gallery/adventure-gallery';
import { adventures } from './adventures.data';

@Component({
  selector: 'app-adventure-detail',
  standalone: true,
  imports: [RouterLink, DecimalPipe, Navbar, Footer, AdventureGallery],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './adventure-detail.html',
  styleUrl: './adventure-detail.css',
})
export class AdventureDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  protected readonly adventure = computed(() => adventures.find(a => a.slug === this.params().get('slug')));
}
