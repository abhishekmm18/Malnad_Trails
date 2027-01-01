import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FoodCard } from '../food/food-card';
import { adventures } from './adventures.data';

@Component({
  selector: 'app-adventure-list',
  standalone: true,
  imports: [RouterLink, DecimalPipe, FoodCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './adventure-list.html',
  styleUrl: './adventure-list.css',
})
export class AdventureList {
  protected readonly adventures = adventures;
  protected readonly activeCard = signal(0);
  protected readonly cardIndexes = Array.from({ length: adventures.length + 1 }, (_, index) => index);

  protected moveToCard(grid: HTMLElement, index: number): void {
    const card = grid.children.item(index) as HTMLElement | null;
    if (!card) return;
    grid.scrollBy({
      left: card.getBoundingClientRect().left - grid.getBoundingClientRect().left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  protected updateActiveCard(grid: HTMLElement): void {
    const left = grid.getBoundingClientRect().left;
    let closest = 0;
    let distance = Infinity;
    Array.from(grid.children).forEach((card, index) => {
      const current = Math.abs(card.getBoundingClientRect().left - left);
      if (current < distance) { closest = index; distance = current; }
    });
    this.activeCard.set(closest);
  }
}
