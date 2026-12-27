import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { media } from '../../../../core/config/media.config';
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
  protected readonly photo = media.images.hero;
}
