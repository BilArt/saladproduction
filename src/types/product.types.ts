import type { Ingredient } from "./ingredient.types";

export interface Packaging {
  weightInGrams: number;
  filmType: "transparent" | "eco" | "green";
  labelType: "big-normal" | "big-eco" | "white-square";
  boxQuantity: number;
}

export interface FinishedProduct {
  id: number;
  name: string;
  baseIngredient: Ingredient;
  packaging: Packaging;
}
