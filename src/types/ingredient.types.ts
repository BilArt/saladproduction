import type { Supplier } from "./supplier.types";

export interface Ingredient {
  id: number;
  name: string;
}

export interface IngredientBatch {
  id: number;
  ingredient: Ingredient;
  supplier: Supplier;
  arrivalDate: Date;
  expiryDate: Date;
  quantityKg: number;
  quantityBoxes: number;
  quantityPallerts: number;
}
