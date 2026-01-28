import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "../../components/ThemeToggle";

interface ProductHeaderProps {
    user: {
        name?: string;
        email?: string;
    } | null;
    onLogout: () => void;
}

export function ProductHeader({ user, onLogout }: ProductHeaderProps) {
    const pathname = usePathname();
    const isInventory = pathname.includes("/inventory");
    const pageTitle = isInventory ? "Inventory" : "Dashboard";

    return (
        <div className="sticky top-4 z-40 mb-8 flex flex-col md:flex-row items-center justify-between shadow-xl p-4 md:p-5 rounded-xl bg-white/80 dark:bg-stone-900/80 backdrop-blur-md border border-white/20 dark:border-stone-800/50 transition-all duration-300 gap-4 md:gap-0">
            <div className="px-2 md:px-5 text-center md:text-left">
                <h1 className="text-2xl md:text-4xl font-bold text-coffee-900 dark:text-stone-100 mb-1 md:mb-2">
                    Product <span className="text-coffee-600 dark:text-coffee-400">{pageTitle}</span>
                </h1>
                <p className="text-coffee-700 dark:text-stone-400 text-sm md:text-xl font-mono">
                    Welcome, {user?.name || user?.email || "User"}
                </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-6 w-full md:w-auto">
                <div className="flex gap-2 w-full sm:w-auto justify-center">
                    <a
                        href="/products"
                        className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium transition-colors ${!isInventory
                            ? "bg-coffee-100 text-coffee-900 dark:bg-stone-800 dark:text-stone-100"
                            : "text-coffee-700 dark:text-stone-300 hover:bg-coffee-50 dark:hover:bg-stone-800/50"
                            }`}
                    >
                        Dashboard
                    </a>
                    <a
                        href="/products/inventory"
                        className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium transition-colors ${isInventory
                            ? "bg-coffee-100 text-coffee-900 dark:bg-stone-800 dark:text-stone-100"
                            : "text-coffee-700 dark:text-stone-300 hover:bg-coffee-50 dark:hover:bg-stone-800/50"
                            }`}
                    >
                        Inventory
                    </a>
                </div>
                <div className="hidden sm:block h-6 w-px bg-coffee-200 dark:bg-stone-700"></div>
                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <Button onClick={onLogout} variant="destructive" size="default" className="md:text-lg">
                        Logout
                    </Button>
                </div>
            </div>
        </div>
    );
}
