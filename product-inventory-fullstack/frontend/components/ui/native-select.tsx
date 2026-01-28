import * as React from "react"
import { cn } from "@/lib/tailwindfix"

export interface NativeSelectProps
    extends React.SelectHTMLAttributes<HTMLSelectElement> { }

const NativeSelect = React.forwardRef<HTMLSelectElement, NativeSelectProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <div className="relative">
                <select
                    className={cn(
                        "w-full appearance-none px-4 py-2.5 bg-white dark:bg-stone-800 border border-coffee-300 dark:border-stone-600 rounded-lg text-base text-coffee-900 dark:text-stone-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500 transition-all disabled:opacity-50 disabled:pointer-events-none",
                        className
                    )}
                    ref={ref}
                    {...props}
                >
                    {children}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-coffee-500 dark:text-stone-400">
                    <svg
                        className="h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>
            </div>
        )
    }
)
NativeSelect.displayName = "NativeSelect"

export { NativeSelect }
