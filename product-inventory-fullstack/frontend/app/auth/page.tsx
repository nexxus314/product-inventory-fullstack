"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { login, signup, isAuthenticated } from "lib/auth";
import { logger } from "lib/logger";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "../components/ThemeToggle";

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/products");
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await login({ email, password });
      logger.info("User logged in", { email });
      router.push("/products");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed. Please try again.";
      setError(message);
      logger.error("Login failed", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await signup({ name, email, password });
      logger.info("User signed up", { email });
      router.push("/products");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Signup failed. Please try again.";
      setError(message);
      logger.error("Signup failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-coffee-50 via-latte-100 to-coffee-100 dark:from-stone-900 dark:via-stone-800 dark:to-stone-950 flex flex-col gap-3 items-center justify-center p-4">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <div className="text-coffee-600 p-6 text-center mb-8">
        <h1 className="md:text-8xl text-3xl font-bold mb-2 text-coffee-900 dark:text-coffee-100">Product Inventory</h1>
        <p className="text-coffee-600 dark:text-coffee-300">Manage your inventory with ease</p>
      </div>
      <div className="w-full max-w-md">
        <div className="bg-latte-50 dark:bg-stone-900 rounded-2xl shadow-2xl border border-coffee-200 dark:border-stone-700 overflow-hidden">




          <div className="flex border-b border-coffee-200 dark:border-stone-700">
            <Button
              onClick={() => {
                setIsLogin(true);
                setError("");
              }}
              variant="ghost"
              className={`flex-1 py-4 px-6 font-semibold rounded-none ${isLogin
                ? "bg-coffee-50 text-coffee-900 border-b-2 border-coffee-600"
                : "text-coffee-600"
                }`}
            >
              Login
            </Button>
            <Button
              onClick={() => {
                setIsLogin(false);
                setError("");
              }}
              variant="ghost"
              className={`flex-1 py-4 px-6 font-semibold rounded-none ${!isLogin
                ? "bg-coffee-50 text-coffee-900 border-b-2 border-coffee-600"
                : "text-coffee-600"
                }`}
            >
              Sign Up
            </Button>
          </div>


          <div className="p-6">
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {error}
                </div>
              </div>
            )}

            {isLogin ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm font-semibold text-coffee-800 dark:text-stone-300">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-2.5 border border-coffee-300 dark:border-stone-600 rounded-lg text-base text-coffee-900 dark:text-stone-100 bg-latte-100 dark:bg-stone-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500 transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-semibold text-coffee-800 dark:text-stone-300">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    required
                    className="w-full px-4 py-2.5 border border-coffee-300 dark:border-stone-600 rounded-lg text-base text-coffee-900 dark:text-stone-100 bg-latte-100 dark:bg-stone-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500 transition-all"
                    placeholder="Enter your password"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full"
                  size="lg"
                >
                  {loading ? "Logging in..." : "Login"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm font-semibold text-coffee-800 dark:text-stone-300">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-2.5 border border-coffee-300 dark:border-stone-600 rounded-lg text-base text-coffee-900 dark:text-stone-100 bg-latte-100 dark:bg-stone-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500 transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-semibold text-coffee-800 dark:text-stone-300">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-2.5 border border-coffee-300 dark:border-stone-600 rounded-lg text-base text-coffee-900 dark:text-stone-100 bg-latte-100 dark:bg-stone-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500 transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-semibold text-coffee-800 dark:text-stone-300">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    required
                    minLength={6}
                    className="w-full px-4 py-2.5 border border-coffee-300 dark:border-stone-600 rounded-lg text-base text-coffee-900 dark:text-stone-100 bg-latte-100 dark:bg-stone-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500 transition-all"
                    placeholder="Create a password"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full"
                  size="lg"
                >
                  {loading ? "Signing up..." : "Sign Up"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
