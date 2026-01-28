export function ProductFooter() {
    return (
        <footer className="mt-12 py-8 border-t border-coffee-200 dark:border-stone-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-coffee-600 dark:text-stone-400">
                <div className="text-sm">
                    © 2024 Product Inventory. All rights reserved.
                </div>
                <div className="flex gap-6 text-sm font-medium">
                    <a href="#" className="hover:text-coffee-900 dark:hover:text-stone-200 transition-colors">
                        Contact Us
                    </a>
                    <a href="#" className="hover:text-coffee-900 dark:hover:text-stone-200 transition-colors">
                        Privacy Policy
                    </a>
                    <a href="#" className="hover:text-coffee-900 dark:hover:text-stone-200 transition-colors">
                        Terms of Service
                    </a>
                </div>
            </div>
        </footer>
    );
}
