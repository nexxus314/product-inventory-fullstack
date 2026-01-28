import { Category } from "./category";

export interface Product {
  ID: number;
  Name: string;
  SKU?: string;
  Price: number;
  Quantity: number;
  Category?: Category;
}

export interface CreateProductRequest {
  Name: string;
  SKU?: string;
  Price: number;
  Quantity: number;
  Category?: {
    ID: number;
  };
}

export interface UpdateProductRequest {
  ID: number;
  Name: string;
  SKU?: string;
  Price: number;
  Quantity: number;
  Category?: {
    ID: number;
  };
}
