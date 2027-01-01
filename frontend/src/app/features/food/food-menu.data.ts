export interface FoodItem {
  readonly id: string;
  readonly name: string;
  readonly category: 'Veg' | 'Non-veg';
  readonly price: number;
  readonly image: string;
}

export const foodItems: readonly FoodItem[] = [];