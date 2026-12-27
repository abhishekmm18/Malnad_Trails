import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-own-4x4',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './own-4x4.html',
  styleUrl: './own-4x4.css',
})
export class Own4x4 {
  protected readonly benefits = [
    'Guided off-road routes',
    'Local trail knowledge',
    'Scenic destinations',
    'Experiences for eligible 4x4 vehicles',
    'Group and private trip enquiries',
  ];
}
