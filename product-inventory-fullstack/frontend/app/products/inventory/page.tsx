"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser, logout, isAuthenticated } from "lib/auth";
import { ProductHeader } from "../components/ProductHeader";
import { ProductInventory } from "../components/ProductInventory";
import { ProductFooter } from "../components/ProductFooter";

export default function InventoryPage() {
    const router = useRouter();
    const [currentUser, setCurrentUser] = useState<any>(null);
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        if (!isAuthenticated()) {
            router.push("/auth");
            return;
        }
        setCurrentUser(getCurrentUser());
        setIsAuthorized(true);
    }, [router]);

    const handleLogout = () => {
        if (confirm("Are you sure you want to logout?")) {
            logout();
            router.push("/auth");
        }
    };

    if (!isAuthorized) {
        return null;
    }

    return (
        <div className="min-h-screen bg-coffee-50 dark:bg-stone-950 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <ProductHeader user={currentUser} onLogout={handleLogout} />
                <ProductInventory />
                <ProductFooter />
            </div>
        </div>
    );
}
