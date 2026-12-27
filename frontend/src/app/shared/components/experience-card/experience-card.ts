import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Experience } from '../../../core/models/experience.model';
import { SiteIcon } from '../site-icon/site-icon';

@Component({
  selector: 'app-experience-card',
  standalone: true,
  imports: [RouterLink, SiteIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience-card.html',
  styleUrl: './experience-card.css',
})
export class ExperienceCard {
  readonly experience = input.required<Experience>();
}
