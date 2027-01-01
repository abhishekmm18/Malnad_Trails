import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../shared/components/navbar/navbar';
import { Footer } from '../../shared/components/footer/footer';
import { foodItems } from './food-menu.data';

@Component({
  selector: 'app-food-menu',
  standalone: true,
  imports: [DecimalPipe, RouterLink, Navbar, Footer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './food-menu.html',
  styleUrl: './food-menu.css',
})
export class FoodMenu {
  protected readonly items = foodItems;
  protected readonly quantities = signal<Record<string, number>>({});
  protected readonly cart = computed(() => this.items.filter(item => this.quantity(item.id) > 0));
  protected readonly total = computed(() => this.cart().reduce((sum, item) => sum + item.price * this.quantity(item.id), 0));
  protected readonly deposit = computed(() => Math.round(this.total() * 0.25 * 100) / 100);
  protected quantity(id: string): number { return this.quantities()[id] ?? 0; }
  protected change(id: string, amount: number): void {
    this.quantities.update(values => ({ ...values, [id]: Math.max(0, (values[id] ?? 0) + amount) }));
  }
  protected summary(): string {
    return this.cart().map(item => item.name + ' × ' + this.quantity(item.id)).join(', ').slice(0, 400);
  }
}