import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ExperienceCard } from '../../../../shared/components/experience-card/experience-card';
import { SiteIcon } from '../../../../shared/components/site-icon/site-icon';
import { experiences } from '../../data/experiences.data';

@Component({
  selector: 'app-experience-list',
  standalone: true,
  imports: [ExperienceCard, RouterLink, SiteIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience-list.html',
  styleUrl: './experience-list.css',
})
export class ExperienceList {
  protected readonly items = experiences;
  private readonly route = inject(ActivatedRoute);
  private readonly query = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });
  protected readonly selected = computed(() =>
    this.items.find((item) => item.id === this.query().get('experience')),
  );
  private readonly detail = viewChild<ElementRef<HTMLElement>>('detail');

  constructor() {
    afterRenderEffect(() => {
      if (this.selected()) {
        this.detail()?.nativeElement.focus({ preventScroll: true });
      }
    });
  }
}
