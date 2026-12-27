import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteIcon } from '../../../../shared/components/site-icon/site-icon';

@Component({
  selector: 'app-call-to-action',
  standalone: true,
  imports: [RouterLink, SiteIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './call-to-action.html',
  styleUrl: './call-to-action.css',
})
export class CallToAction {}
