import { BarChart3, Package, Layers, Tag, Warehouse, Receipt, ShoppingCart, Users, FileText, Settings } from "lucide-react";
import OverviewTab from "@/components/dashboard/overview-tab";
import SellingTab from "@/components/dashboard/selling-tab";
import InventoryTab from "@/components/dashboard/inventory-tab";
import TransactionsTab from "@/components/dashboard/transactions-tab";
import ReportsTab from "@/components/dashboard/reports-tab";
import CategoriesTab from "@/components/dashboard/categories-tab";
import ProductsTab from "@/components/dashboard/products-tab";
import SubProductsTab from "@/components/dashboard/subproducts-tab";
import UsersTab from "@/components/dashboard/users-tab";
// import SettingsTab from "@/components/dashboard/settings-tab";
// ... import all your other tab components

export const DASHBOARD_TABS = {
  overview: { id: "overview", label: "Overview", icon: BarChart3, component: OverviewTab },
  selling: { id: "selling", label: "Selling", icon: ShoppingCart, component: SellingTab },
  inventory: { id: "inventory", label: "Inventory", icon: Warehouse, component: InventoryTab },
  transactions: { id: "transactions", label: "Transactions", icon: Receipt, component: TransactionsTab },
  reports: { id: "reports", label: "Reports", icon: FileText, component: ReportsTab },
  categories: { id: "categories", label: "Categories", icon: Tag, component: CategoriesTab },
  products: { id: "products", label: "Products", icon: Package, component: ProductsTab },
  subproducts: { id: "subproducts", label: "Sub-Products", icon: Layers, component: SubProductsTab },
  users: { id: "users", label: "Users", icon: Users, component: UsersTab },
//   settings: { id: "settings", label: "Settings", icon: Settings, component: SettingsTab },
} as const;

export type AdminTabId = keyof typeof DASHBOARD_TABS;
export const ALL_TAB_IDS = Object.keys(DASHBOARD_TABS) as AdminTabId[];