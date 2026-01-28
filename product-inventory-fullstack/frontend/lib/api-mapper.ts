
import { Product } from "types/product";
import { Category } from "types/category";

interface BackendProduct {
  id: number;
  name: string;
  sku?: string | null;
  price: number;
  quantity: number;
  category?: {
    id: number;
    name: string;
  } | null;
}

interface BackendCategory {
  id: number;
  name: string;
}

export function mapBackendProduct(backend: BackendProduct): Product {
  return {
    ID: backend.id ?? (backend as any).ID,
    Name: backend.name ?? (backend as any).Name,
    SKU: backend.sku ?? (backend as any).SKU ?? undefined,
    Price: backend.price ?? (backend as any).Price,
    Quantity: backend.quantity ?? (backend as any).Quantity,
    Category: backend.category ?? (backend as any).Category
      ? {
        ID: backend.category?.id ?? (backend as any).Category?.ID,
        Name: backend.category?.name ?? (backend as any).Category?.Name,
      }
      : undefined,
  };
}

export function mapBackendCategory(backend: BackendCategory): Category {
  return {
    ID: backend.id,
    Name: backend.name,
  
  };
}

export function mapBackendProducts(
  backends: BackendProduct[]
): Product[] {
  return backends.map(mapBackendProduct);
}

export function mapBackendCategories(
  backends: BackendCategory[]
): Category[] {
  return backends.map(mapBackendCategory);
}
