import { ChangeDetectionStrategy, Component } from '@angular/core';
import { media } from '../../../../core/config/media.config';
import { SiteIcon, SiteIconName } from '../../../../shared/components/site-icon/site-icon';

@Component({
  selector: 'app-why-malnad',
  standalone: true,
  imports: [SiteIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './why-malnad.html',
  styleUrl: './why-malnad.css',
})
export class WhyMalnad {
  protected readonly photo = media.images.scenic;
  protected readonly reasons: readonly { icon: SiteIconName; title: string; text: string }[] = [
    {
      icon: 'compass',
      title: 'Local knowledge',
      text: 'Plan with an awareness of the terrain and changing conditions.',
    },
    {
      icon: 'leaf',
      title: 'Nature first',
      text: 'Explore with care for the landscapes and communities around you.',
    },
    {
      icon: 'people',
      title: 'Local operators',
      text: 'Connect with local operators to discuss routes and arrangements.',
    },
    {
      icon: 'message',
      title: 'Simple enquiries',
      text: 'Start with an enquiry and confirm the details directly with the operator.',
    },
  ];
}
