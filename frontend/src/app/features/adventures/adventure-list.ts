import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { adventures } from './adventures.data';

@Component({
  selector: 'app-adventure-list',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './adventure-list.html',
  styleUrl: './adventure-list.css',
})
export class AdventureList {
  protected readonly adventures = adventures;
}
