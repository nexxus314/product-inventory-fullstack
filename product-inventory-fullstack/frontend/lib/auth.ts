
const API_BASE_URL = "/api/proxy";
export interface User {
  id: number;
  name: string;
  email: string;
  role?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  name: string;
  email: string;
  password: string;
}

/**
 * Safely parse JSON responses
 * Prevents crashes on empty / invalid JSON
 */
async function safeParseJSON(response: Response): Promise<any> {
  const text = await response.text();
  return text ? JSON.parse(text) : {};
}

/**
 * Get user-friendly error message for auth errors
 */
function getAuthErrorMessage(status: number, defaultMessage: string): string {
  const errorMessages: Record<number, string> = {
    400: "Invalid email or password format.",
    401: "Invalid email or password. Please try again.",
    403: "Account is disabled. Please contact support.",
    409: "An account with this email already exists.",
    422: "Invalid input. Please check your information.",
    500: "Server error. Please try again later.",
  };

  return errorMessages[status] || defaultMessage;
}

/**
 * Login user
 */
export async function login(
  credentials: LoginRequest
): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const data = await safeParseJSON(response);

    if (!response.ok) {
      const errorMessage = getAuthErrorMessage(
        response.status,
        data.error || "Login failed"
      );
      throw new Error(errorMessage);
    }

    if (data.token && data.user && typeof window !== "undefined") {
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("currentUser", JSON.stringify(data.user));
    }

    return data;
  } catch (error) {
    // Handle network errors
    if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
      throw new Error(
        "Cannot connect to server. Please check your internet connection and try again."
      );
    }
    throw error;
  }
}

/**
 * Signup new user
 */
export async function signup(
  userData: SignupRequest
): Promise<AuthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const data = await safeParseJSON(response);

    if (!response.ok) {
      const errorMessage = getAuthErrorMessage(
        response.status,
        data.error || "Signup failed"
      );
      throw new Error(errorMessage);
    }

    if (data.token && data.user && typeof window !== "undefined") {
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("currentUser", JSON.stringify(data.user));
    }

    return data;
  } catch (error) {
    // Handle network errors
    if (error instanceof TypeError && error.message.includes("Failed to fetch")) {
      throw new Error(
        "Cannot connect to server. Please check your internet connection and try again."
      );
    }
    throw error;
  }
}


export function logout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("authToken");
    localStorage.removeItem("currentUser");
  }
}


export function getCurrentUser(): User | null {
   if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
    // Return a mock user if no real user is found
    const userStr = localStorage.getItem("currentUser");
    if (!userStr) {
      return {
        id: 999,
        name: "Dev User",
        email: "dev@example.com",
        role: "admin"
      };
    }
  }
  if (typeof window === "undefined") return null;

  const userStr = localStorage.getItem("currentUser");
  if (!userStr) return null;

  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}


export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("authToken");
}


export function isAuthenticated(): boolean {
  return getAuthToken() !== null && getCurrentUser() !== null;
}


export async function authenticatedFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = getAuthToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  return fetch(url, {
    ...options,
    headers,
  });
}
