"use client";

import { useEffect, useState } from "react";
import {
    getCategories,
    createCategory,
    searchProducts,
    getLowStockProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getAllProducts,
} from "lib/api";
import { Product, CreateProductRequest, UpdateProductRequest } from "types/product";
import { Category } from "types/category";
import { logger } from "lib/logger";
import { SimpleProductModal } from "./SimpleProductModal";
import { SimpleProductTable } from "./SimpleProductTable";
import { CategoryModal } from "./CategoryModal";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { toast } from "sonner";

export function ProductInventory() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [searchName, setSearchName] = useState("");
    const [searchCategory, setSearchCategory] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | undefined>();

    useEffect(() => {
        loadCategories();
        loadProducts();
    }, []);

    const loadCategories = async () => {
        try {
            const data = await getCategories();
            setCategories(data);
        } catch (err) {
            logger.error("Failed to load categories", err);
            setError(err instanceof Error ? err.message : "Failed to load categories");
        }
    };

    const loadProducts = async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await searchProducts(searchName, searchCategory);
            setProducts(data);
            logger.info("Products loaded", { count: data.length });
        } catch (err) {
            const message = err instanceof Error ? err.message : "Failed to load products";
            setError(message);
            logger.error("Failed to load products", err);
        } finally {
            setLoading(false);
        }
    };

    const loadLowStock = async () => {
        setLoading(true);
        setError(null);
        setSearchName("");
        setSearchCategory("");

        try {
            const data = await getLowStockProducts();
            setProducts(data);
            logger.info("Low stock products loaded", { count: data.length });
        } catch (err) {
            const message = err instanceof Error ? err.message : "Failed to load low stock products";
            setError(message);
            logger.error("Failed to load low stock products", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveProduct = async (
        productData: CreateProductRequest | UpdateProductRequest
    ) => {
        try {
            if ("ID" in productData) {
                await updateProduct(productData as UpdateProductRequest);
                logger.info("Product updated", { id: productData.ID });
                toast.success("Product updated successfully!");
            } else {
                await createProduct(productData);
                logger.info("Product created");
                toast.success("Product added successfully!");
            }
            await loadProducts();
            setIsModalOpen(false);
            setEditingProduct(undefined);
        } catch (err) {
            logger.error("Failed to save product", err);
            const message = err instanceof Error ? err.message : "Failed to save product";
            toast.error("Error saving product: " + message);
            throw err;
        }
    };

    const handleEdit = async (product: Product) => {
        try {
            const allProducts = await getAllProducts();
            const fullProduct = allProducts.find((p) => p.ID === product.ID);

            if (fullProduct) {
                setEditingProduct(fullProduct);
                setIsModalOpen(true);
            } else {
                toast.error("Product not found");
            }
        } catch (err) {
            logger.error("Error loading product", err);
            toast.error("Error loading product");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this product?")) {
            return;
        }

        try {
            await deleteProduct(id);
            logger.info("Product deleted", { id });
            await loadProducts();
            toast.success("Product deleted successfully!");
        } catch (err) {
            const message = err instanceof Error ? err.message : "Failed to delete product";
            // If it's a server error, it might have actually worked but failed to respond cleanly
            // We should reload to check.
            logger.error("Failed to delete product", err);

            if (message.includes("500") || message.includes("Server error")) {
                toast.warning("The server reported an error, but we will refresh to check if the delete happened.");
                await loadProducts();
            } else {
                toast.error("Error deleting product: " + message);
            }
        }
    };

    const handleAddNew = () => {
        setEditingProduct(undefined);
        setIsModalOpen(true);
    };

    const handleAddCategory = () => {
        setIsCategoryModalOpen(true);
    };

    const handleSaveCategory = async (name: string) => {
        try {
            await createCategory({ name });
            logger.info("Category created", { name });
            await loadCategories();
            setIsCategoryModalOpen(false);
            toast.success("Category added successfully!");
        } catch (err) {
            logger.error("Failed to save category", err);
            toast.error("Error adding category");
            throw err;
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        loadProducts();
    };

    return (
        <div className="space-y-8">
            <div className="bg-latte-50 dark:bg-stone-900 rounded-4xl shadow-sm border border-coffee-200 dark:border-stone-800 p-6">
                <form onSubmit={handleSearch} className="mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                        <div>
                            <label className="block mb-2 text-sm font-semibold text-coffee-800 dark:text-stone-300">
                                Search Product by Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter product name"
                                value={searchName}
                                onChange={(e) => setSearchName(e.target.value)}
                                onKeyPress={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        loadProducts();
                                    }
                                }}
                                className="w-full px-4 py-2.5 border border-coffee-300 dark:border-stone-600 rounded-lg text-base text-coffee-900 dark:text-stone-100 bg-white dark:bg-stone-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500 transition-all"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-semibold text-coffee-800 dark:text-stone-300">
                                Filter by Category
                            </label>
                            <NativeSelect
                                value={searchCategory}
                                onChange={(e) => setSearchCategory(e.target.value)}
                            >
                                <option value="">All Categories</option>
                                {categories.map((cat) => (
                                    <option key={cat.ID} value={cat.Name}>
                                        {cat.Name}
                                    </option>
                                ))}
                            </NativeSelect>
                        </div>

                        <Button type="submit" variant="default">
                            Search
                        </Button>

                        <Button type="button" onClick={loadLowStock} variant="secondary">
                            Low Stock
                        </Button>
                    </div>
                </form>

                <div className="flex gap-3">
                    <Button onClick={handleAddNew} variant="default" className="w-full">
                        + Add Product
                    </Button>
                    <Button onClick={handleAddCategory} variant="default" className="w-full">
                        + Add Category
                    </Button>
                </div>
            </div>

            {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-4xl mb-4">
                    <div className="flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                            />
                        </svg>
                        {error}
                    </div>
                </div>
            )}

            <div className="bg-latte-50 dark:bg-stone-900 rounded-4xl shadow-sm border border-coffee-200 dark:border-stone-800 overflow-hidden">
                <SimpleProductTable
                    products={products}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    isLoading={loading}
                />
            </div>

            <SimpleProductModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingProduct(undefined);
                }}
                onSave={handleSaveProduct}
                product={editingProduct}
                categories={categories}
            />

            <CategoryModal
                isOpen={isCategoryModalOpen}
                onClose={() => setIsCategoryModalOpen(false)}
                onSave={handleSaveCategory}
            />
        </div>
    );
}
