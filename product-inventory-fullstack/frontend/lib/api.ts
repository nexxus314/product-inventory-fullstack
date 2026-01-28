import { logger } from "./logger";
import {
  Product,
  CreateProductRequest,
  UpdateProductRequest,
} from "../types/product";
import { Category } from "../types/category";
import { authenticatedFetch } from "./auth";
import {
  mapBackendProducts,
  mapBackendCategories,
  mapBackendProduct,
  mapBackendCategory,
} from "./api-mapper";

const API_BASE_URL = "/api/proxy";

const API = `${API_BASE_URL}/api`;

interface ApiError extends Error {
  status?: number;
  statusText?: string;
}

function getErrorMessage(status: number, defaultMessage: string): string {
  const errorMessages: Record<number, string> = {
    400: "Invalid request. Please check your input.",
    401: "Session expired. Please login again.",
    403: "You don't have permission to perform this action.",
    404: "Resource not found.",
    409: "This resource already exists.",
    422: "Validation error. Please check your input.",
    429: "Too many requests. Please try again later.",
    500: "Server error. Please try again later.",
    502: "Bad gateway. The server is temporarily unavailable.",
    503: "Service unavailable. Please try again later.",
    504: "Gateway timeout. The server took too long to respond.",
  };

  return errorMessages[status] || defaultMessage;
}


async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const status = response.status;
    const statusText = response.statusText;
    let errorMessage = `API Error ${status}: ${statusText}`;

    try {
      const text = await response.text();
      if (text) {
        const json = JSON.parse(text);
        errorMessage = json.error || json.message || errorMessage;
      }
    } catch {

    }

    const userFriendlyMessage = getErrorMessage(status, errorMessage);
    const error: ApiError = new Error(userFriendlyMessage);
    error.status = status;
    error.statusText = statusText;

    logger.error("API request failed", error, {
      url: response.url,
      status,
      statusText,
      errorCategory:
        status >= 500 ? "5xx" : status >= 400 ? "4xx" : "other",
    });

    throw error;
  }


  try {
    const text = await response.text();
    return (text ? JSON.parse(text) : {}) as T;
  } catch (error) {
    logger.error("Failed to parse API response", error);
    throw new Error("Invalid JSON response from server");
  }
}

// ==================== Category APIs ==================== //

export async function getCategories(): Promise<Category[]> {
  const response = await authenticatedFetch(`${API}/categories`);
  const data = await handleResponse<any[]>(response);
  return Array.isArray(data) ? mapBackendCategories(data) : [];
}

export async function createCategory(
  data: { name: string }
): Promise<Category> {
  const response = await authenticatedFetch(`${API}/categories/create`, {
    method: "POST",
    body: JSON.stringify(data),
  });

  const result = await handleResponse<any>(response);
  return mapBackendCategory(result);
}

// ==================== Product APIs ==================== 

export async function searchProducts(
  name: string = "",
  category: string = ""
): Promise<Product[]> {
  const params = new URLSearchParams();
  if (name) params.append("name", name);
  if (category) params.append("category", category);

  const response = await authenticatedFetch(
    `${API}/products/search?${params.toString()}`
  );

  const data = await handleResponse<any[]>(response);
  return Array.isArray(data) ? mapBackendProducts(data) : [];
}

export async function getLowStockProducts(): Promise<Product[]> {
  const response = await authenticatedFetch(`${API}/products/low-stock`);
  const data = await handleResponse<any[]>(response);

  return Array.isArray(data) ? mapBackendProducts(data) : [];

}

export async function getAllProducts(): Promise<Product[]> {
  const response = await authenticatedFetch(`${API}/products`);
  const data = await handleResponse<any[]>(response);
  return Array.isArray(data) ? mapBackendProducts(data) : [];
}

export async function createProduct(
  product: CreateProductRequest
): Promise<Product> {
  const backendProduct: any = {
    name: product.Name,
    sku: product.SKU,
    price: product.Price,
    quantity: product.Quantity,
  };

  if (product.Category) {
    backendProduct.category = { id: product.Category.ID };
  }

  const response = await authenticatedFetch(`${API}/products/create`, {
    method: "POST",
    body: JSON.stringify(backendProduct),
  });

  const data = await handleResponse<any>(response);
  return mapBackendProduct(data);
}

export async function updateProduct(
  product: UpdateProductRequest
): Promise<Product> {
  const backendProduct: any = {
    id: product.ID,
    name: product.Name,
    sku: product.SKU,
    price: product.Price,
    quantity: product.Quantity,
  };

  if (product.Category) {
    backendProduct.category = { id: product.Category.ID };
  }

  const response = await authenticatedFetch(`${API}/products/update`, {
    method: "PUT",
    body: JSON.stringify(backendProduct),
  });

  const data = await handleResponse<any>(response);
  return mapBackendProduct(data);
}

export async function deleteProduct(id: number): Promise<void> {
  const response = await authenticatedFetch(
    `${API}/products/delete?id=${id}`,
    { method: "DELETE" }
  );

  if (!response.ok && response.status !== 204) {
    throw new Error(`Failed to delete product: ${response.statusText}`);
  }
}
