"use client";

import { useEffect, useState } from "react";
import { searchProducts } from "lib/api";
import { Product } from "types/product";
import { logger } from "lib/logger";
import { StockPieChart } from "./StockPieChart";

function DashboardCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`h-full bg-latte-50 dark:bg-stone-900 rounded-4xl p-6 shadow-sm border border-coffee-200 dark:border-stone-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${className}`}>
            {children}
        </div>
    );
}

export function ProductDashboard() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await searchProducts("", "");
            setProducts(data);
            logger.info("Products loaded for stats", { count: data.length });
        } catch (err) {
            const message = err instanceof Error ? err.message : "Failed to load products";
            setError(message);
            logger.error("Failed to load products", err);
        } finally {
            setLoading(false);
        }
    };

    const stats = {
        total: products.length,
        lowCount: products.filter((p) => p.Quantity < 5).length,
    };

    if (loading) {
        return (
            <div className="text-center p-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-coffee-600 dark:border-stone-400 mb-4"></div>
                <div className="text-coffee-700 dark:text-stone-400 font-medium ">Loading dashboard...</div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 items-stretch">
            <DashboardCard className="flex flex-col text-center justify-center">
                <div className="text-xl font-mono font-bold text-coffee-700 dark:text-stone-400 mb-2 uppercase">
                    Total Products
                </div>
                <div className="text-6xl font-bold text-coffee-900 dark:text-stone-100">{stats.total}</div>
            </DashboardCard>
            <DashboardCard className="flex flex-col text-center justify-center">
                <div className="text-xl font-bold text-coffee-700 font-mono dark:text-stone-400 mb-2 uppercase text-center tracking-wide">
                    Low Stock Items
                </div>
                <div className="text-6xl font-bold text-red-600">{stats.lowCount}</div>
            </DashboardCard>
            <DashboardCard>
                <StockPieChart total={stats.total} lowStock={stats.lowCount} />
            </DashboardCard>
        </div>
    );
}
