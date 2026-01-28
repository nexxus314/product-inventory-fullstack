"use client";

import { useState, useEffect } from "react";
import { Product, CreateProductRequest, UpdateProductRequest } from "types/product";
import { Category } from "types/category";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";

interface SimpleProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: CreateProductRequest | UpdateProductRequest) => Promise<void>;
  product?: Product;
  categories: Category[];
}

export function SimpleProductModal({
  isOpen,
  onClose,
  onSave,
  product,
  categories,
}: SimpleProductModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    categoryId: "",
    price: "",
    quantity: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.Name || "",
        sku: product.SKU || "",
        categoryId: product.Category?.ID?.toString() || "",
        price: product.Price?.toString() || "",
        quantity: product.Quantity?.toString() || "",
      });
    } else {
      setFormData({
        name: "",
        sku: "",
        categoryId: "",
        price: "",
        quantity: "",
      });
    }
    setError("");
  }, [product, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      if (!formData.name.trim() || !formData.sku.trim() || !formData.categoryId) {
        throw new Error("Please fill in all required fields (Name, SKU, Category)");
      }

      const price = formData.price ? parseFloat(formData.price) : 0;
      const quantity = formData.quantity ? parseInt(formData.quantity, 10) : 0;

      if (isNaN(price) || price <= 0) {
        throw new Error("Please enter a valid price (must be greater than 0)");
      }

      if (isNaN(quantity)) {
        throw new Error("Please enter a valid quantity");
      }

      const productData: CreateProductRequest | UpdateProductRequest = {
        ...(product && { ID: product.ID }),
        Name: formData.name.trim(),
        SKU: formData.sku.trim(),
        Price: price,
        Quantity: quantity,
        Category: {
          ID: parseInt(formData.categoryId, 10),
        },
      };

      await onSave(productData);
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save product";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] bg-latte-50 dark:bg-stone-900 border-coffee-200 dark:border-stone-700">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-coffee-900 dark:text-stone-100">
            {product ? "Edit Product" : "Add New Product"}
          </DialogTitle>
          <DialogDescription className="text-coffee-600 dark:text-stone-400">
            {product
              ? "Make changes to your product here."
              : "Enter the details for your new product."}
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-coffee-800 dark:text-stone-300">
              Name *
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter product name"
              className="bg-white dark:bg-stone-800 border-coffee-300 dark:border-stone-600"
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="sku" className="text-coffee-800 dark:text-stone-300">
              SKU *
            </Label>
            <Input
              id="sku"
              value={formData.sku}
              onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              placeholder="Enter SKU"
              className="bg-white dark:bg-stone-800 border-coffee-300 dark:border-stone-600"
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="category" className="text-coffee-800 dark:text-stone-300">
              Category *
            </Label>
            <NativeSelect
              id="category"
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              className="bg-white dark:bg-stone-800 border-coffee-300 dark:border-stone-600"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.ID} value={cat.ID}>
                  {cat.Name}
                </option>
              ))}
            </NativeSelect>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="price" className="text-coffee-800 dark:text-stone-300">
                Price *
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                className="bg-white dark:bg-stone-800 border-coffee-300 dark:border-stone-600"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="quantity" className="text-coffee-800 dark:text-stone-300">
                Quantity *
              </Label>
              <Input
                id="quantity"
                type="number"
                min="0"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                placeholder="0"
                className="bg-white dark:bg-stone-800 border-coffee-300 dark:border-stone-600"
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
