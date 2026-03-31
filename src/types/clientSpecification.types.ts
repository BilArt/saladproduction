import type { FinishedProduct } from "./product.types";

export interface Client {
  id: number;
  country: string;
  city: string;
  adress: string;
}

export interface ClientSpecification {
  id: number;
  client: Client;
  finishedProduct: FinishedProduct;
  dateOfFinishing: Date;
  dateOfDeparture: Date;
}
