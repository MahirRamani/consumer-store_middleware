export const ROLES = {
  ADMIN: { id: "admin", name: "Admin" },
  ACCOUNTANT: { id: "accountant", name: "Accountant" },
  SUPERUSER: { id: "superuser", name: "Superuser" },
} as const;

// Dynamically creates a union type of all possible role IDs (e.g., "employee" | "accountant" | ...)
export type AppRole = (typeof ROLES)[keyof typeof ROLES]["id"];