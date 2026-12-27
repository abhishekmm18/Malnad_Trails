import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { creditedImages } from '../../../core/config/media.config';
import { navigation } from '../../data/navigation';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly links = navigation;
  protected readonly photos = creditedImages;
  protected readonly year = new Date().getFullYear();
}
