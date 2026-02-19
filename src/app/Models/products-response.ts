import { Product } from "./product2";

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
