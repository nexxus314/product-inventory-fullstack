"use client";

import { useState, useMemo } from "react";

import { Product } from "types/product";
import { Button } from "@/components/ui/button";

interface SimpleProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
  isLoading?: boolean;
}

function getStatus(quantity: number): string {
  if (quantity === 0) return "Out of Stock";
  if (quantity < 5) return "Low Stock";
  return "In Stock";
}

function getStatusClass(quantity: number): string {
  if (quantity === 0) return "status-out-of-stock";
  if (quantity < 5) return "status-low-stock";
  return "status-in-stock";
}

export function SimpleProductTable({
  products,
  onEdit,
  onDelete,
  isLoading,
}: SimpleProductTableProps) {
  if (isLoading) {
    return (
      <div className="text-center p-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-coffee-600 dark:border-stone-400 mb-4"></div>
        <div className="text-coffee-700 dark:text-stone-400 font-medium ">Loading products...</div>
      </div>
    );
  }

  const [sortConfig, setSortConfig] = useState<{ key: keyof Product; direction: "asc" | "desc" } | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Reset to first page when products change
  useMemo(() => {
    setCurrentPage(1);
  }, [products]);

  const sortedProducts = useMemo(() => {
    let sortableProducts = [...products];
    if (sortConfig !== null) {
      sortableProducts.sort((a, b) => {
        if (a[sortConfig.key]! < b[sortConfig.key]!) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        return 0;
      });
    }
    return sortableProducts;
  }, [products, sortConfig]);

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);

  const requestSort = (key: keyof Product) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  if (products.length === 0) {
    return (
      <div className="text-center p-12">
        <div className="text-coffee-700 dark:text-stone-400 font-medium">No products found</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white dark:bg-stone-950 rounded-lg overflow-hidden border border-coffee-200 dark:border-stone-800">
      <div className="overflow-auto relative max-h-[600px] scrollbar-thin scrollbar-thumb-coffee-300 dark:scrollbar-thumb-stone-700">
        <table className="w-full border-collapse text-left">
          <thead className="sticky top-0 z-20 shadow-md">
            <tr className="bg-coffee-100 dark:bg-stone-900 border-b border-coffee-200 dark:border-stone-800">
              <th className="px-6 py-4 text-xs font-bold text-coffee-800 dark:text-stone-300 uppercase tracking-wider whitespace-nowrap bg-coffee-100 dark:bg-stone-900 sticky top-0">
                SKU
              </th>
              <th className="px-6 py-4 text-xs font-bold text-coffee-800 dark:text-stone-300 uppercase tracking-wider whitespace-nowrap bg-coffee-100 dark:bg-stone-900 sticky top-0">
                Name
              </th>
              <th className="px-6 py-4 text-xs font-bold text-coffee-800 dark:text-stone-300 uppercase tracking-wider whitespace-nowrap bg-coffee-100 dark:bg-stone-900 sticky top-0">
                Category
              </th>
              <th
                className="px-6 py-4 text-right text-xs font-bold text-coffee-800 dark:text-stone-300 uppercase tracking-wider cursor-pointer hover:bg-coffee-200 dark:hover:bg-stone-800 transition-colors select-none whitespace-nowrap bg-coffee-100 dark:bg-stone-900 sticky top-0"
                onClick={() => requestSort("Price")}
              >
                Price {sortConfig?.key === "Price" && (sortConfig.direction === "asc" ? "↑" : "↓")}
              </th>
              <th className="px-6 py-4 text-right text-xs font-bold text-coffee-800 dark:text-stone-300 uppercase tracking-wider whitespace-nowrap bg-coffee-100 dark:bg-stone-900 sticky top-0">
                Quantity
              </th>
              <th className="px-6 py-4 text-center text-xs font-bold text-coffee-800 dark:text-stone-300 uppercase tracking-wider whitespace-nowrap bg-coffee-100 dark:bg-stone-900 sticky top-0">
                Status
              </th>
              <th className="px-6 py-4 text-center text-xs font-bold text-coffee-800 dark:text-stone-300 uppercase tracking-wider whitespace-nowrap bg-coffee-100 dark:bg-stone-900 sticky top-0">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-coffee-200 dark:divide-stone-800 bg-white dark:bg-stone-950">
            {paginatedProducts.map((product) => {
              const status = getStatus(product.Quantity);
              const statusClass = getStatusClass(product.Quantity);
              const categoryName = product.Category?.Name || "Uncategorized";
              const price = product.Price ? parseFloat(product.Price.toString()).toFixed(2) : "0.00";

              return (
                <tr
                  key={product.ID}
                  className="hover:bg-latte-50 dark:hover:bg-stone-900 transition-colors group"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-coffee-700 dark:text-stone-400 font-mono">
                    {product.SKU || "N/A"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-coffee-900 dark:text-stone-200">
                    {product.Name || "Unknown"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-coffee-700 dark:text-stone-400">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-coffee-50 text-coffee-700 dark:bg-stone-800 dark:text-stone-400 border border-coffee-100 dark:border-stone-700">
                      {categoryName}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-bold text-coffee-900 dark:text-stone-200 font-mono">
                    ${price}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-coffee-900 dark:text-stone-200">
                    {product.Quantity || 0}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <span className={`status-badge ${statusClass} inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border ${statusClass === "status-out-of-stock"
                      ? "bg-red-50 text-red-700 border-red-100 dark:bg-red-900/20 dark:text-red-300 dark:border-red-900/30"
                      : statusClass === "status-low-stock"
                        ? "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-900/30"
                        : "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-900/30"
                      }`}>
                      {status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <div className="flex gap-2 justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                      <Button
                        onClick={() => onEdit(product)}
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 hover:bg-coffee-100 dark:hover:bg-stone-800 text-coffee-600 dark:text-stone-400"
                        title="Edit"
                      >
                        ✏️
                      </Button>
                      <Button
                        onClick={() => onDelete(product.ID)}
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
                        title="Delete"
                      >
                        🗑️
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="border-t border-coffee-200 dark:border-stone-800 bg-coffee-50 dark:bg-stone-900 px-6 py-4 flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-4">
          <span className="text-sm text-coffee-600 dark:text-stone-400 hidden sm:inline">
            Showing <span className="font-semibold text-coffee-900 dark:text-stone-200">{startIndex + 1}</span> to <span className="font-semibold text-coffee-900 dark:text-stone-200">{Math.min(startIndex + itemsPerPage, sortedProducts.length)}</span> of <span className="font-semibold text-coffee-900 dark:text-stone-200">{sortedProducts.length}</span> results
          </span>
          <select
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="text-sm border border-coffee-200 dark:border-stone-700 rounded-lg bg-white dark:bg-stone-800 text-coffee-900 dark:text-stone-200 focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500 p-1.5 cursor-pointer shadow-sm hover:border-coffee-300 dark:hover:border-stone-600 transition-colors"
          >
            <option value={10}>10 per page</option>
            <option value={20}>20 per page</option>
            <option value={50}>50 per page</option>
            <option value={100}>100 per page</option>
          </select>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="text-coffee-700 dark:text-stone-300 border-coffee-200 dark:border-stone-700 hover:bg-white dark:hover:bg-stone-800 disabled:opacity-50"
          >
            Previous
          </Button>
          <div className="flex items-center gap-1 hidden sm:flex">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              // Logic to show a window of pages centered around current page
              let pageNum = i + 1;
              if (totalPages > 5) {
                if (currentPage > 3) {
                  pageNum = currentPage - 2 + i;
                }
                if (pageNum > totalPages) {
                  pageNum = totalPages - 4 + i;
                }
              }

              if (pageNum > totalPages) return null;

              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`min-w-[32px] h-8 rounded-lg text-sm font-medium transition-all ${currentPage === pageNum
                    ? "bg-coffee-600 text-white shadow-md transform scale-105"
                    : "text-coffee-600 dark:text-stone-400 hover:bg-coffee-100 dark:hover:bg-stone-800 hover:text-coffee-900 dark:hover:text-stone-200"
                    }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="text-coffee-700 dark:text-stone-300 border-coffee-200 dark:border-stone-700 hover:bg-white dark:hover:bg-stone-800 disabled:opacity-50"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
