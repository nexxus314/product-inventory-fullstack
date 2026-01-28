import Link from "next/link";

export default function HomePage() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0" />

      <div className="relative px-4 py-24 text-center mt-50">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-coffee-900 dark:text-coffee-100">
          Product <span className="text-coffee-600 dark:text-coffee-400">Inventory</span>
          <br />
          Management System
        </h1>

        <p className="mt-6 text-lg text-coffee-700 dark:text-coffee-200">
          Manage products, track stock levels, and stay organized — all in one place.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/auth"
            className="inline-flex items-center justify-center rounded-lg bg-coffee-600 px-6 py-3 text-white font-medium hover:bg-coffee-700 transition"
          >
            Get Started
          </Link>

          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-lg border border-coffee-300 px-6 py-3 font-medium text-coffee-700 hover:bg-coffee-100 transition dark:border-coffee-600 dark:text-coffee-200 dark:hover:bg-coffee-800"
          >
            View Dashboard
          </Link>

          <Link
            href="/auth"
            className="inline-flex items-center justify-center rounded-lg bg-coffee-400 px-6 py-3 text-white font-medium hover:bg-coffee-600 transition"
          >
            Track Low Stock
          </Link>
        </div>
      </div>
    </section>
  );
}
