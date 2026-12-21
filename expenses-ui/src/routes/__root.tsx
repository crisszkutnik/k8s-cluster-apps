import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useState } from "react";
import { ThemeProvider } from "../components/theme-provider";
import { TremorProvider } from "../components/tremor-provider";
import { Sidebar } from "../components/Sidebar";
import { ToastContainer } from "../components/ui/toast";
import { loadInsertData } from "../lib/service/insertData";
import { useCategoryStore } from "../lib/stores/categoryStore";
import { useSubcategoryStore } from "../lib/stores/subcategoryStore";
import { usePaymentMethodStore } from "../lib/stores/paymentMethodStore";
import { useRecurrentExpenseStore } from "../lib/stores/recurrentExpenseStore";
import { useIsMobile } from "../hooks/use-mobile";
import { Menu, X } from "lucide-react";

// Flag to track if we've already loaded insert data
let insertDataLoaded = false;

function RootComponent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useIsMobile();

  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <TremorProvider>
          <div className="flex w-full h-dvh relative overflow-hidden">
            {/* Mobile menu button */}
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="fixed top-3 left-3 z-50 flex h-10 w-10 items-center justify-center p-2 bg-slate-800 text-slate-100 rounded-md border border-slate-700 hover:bg-slate-700 transition-colors"
                aria-label={sidebarOpen ? "Close menu" : "Open menu"}
              >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            )}

            {/* Sidebar with overlay on mobile */}
            {isMobile && sidebarOpen && (
              <div
                className="fixed inset-0 bg-black/50 z-30"
                onClick={() => setSidebarOpen(false)}
              />
            )}
            <div
              className={`${
                isMobile
                  ? `fixed left-0 top-0 h-dvh z-40 transition-transform duration-300 ${
                      sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    }`
                  : "h-full"
              }`}
            >
              <Sidebar onNavigate={() => isMobile && setSidebarOpen(false)} />
            </div>

            {/* Main content */}
            <main className={`flex-1 min-w-0 w-full overflow-y-auto overflow-x-hidden ${isMobile ? "p-3 pt-16 pb-8" : "p-8"}`}>
              <Outlet />
            </main>
          </div>
          <ToastContainer />
        </TremorProvider>
      </ThemeProvider>
      <TanStackRouterDevtools />
    </>
  );
}

export const Route = createRootRoute({
  beforeLoad: async () => {
    // Only load insert data once on first app load
    if (!insertDataLoaded) {
      const data = await loadInsertData();
      useCategoryStore.getState().setCategories(data.categories);
      useSubcategoryStore.getState().setSubcategories(data.subcategories);
      usePaymentMethodStore.getState().setPaymentMethods(data.paymentMethods);
      useRecurrentExpenseStore
        .getState()
        .setRecurrentExpenses(data.recurrentExpenses);
      insertDataLoaded = true;
    }
  },
  component: RootComponent,
});
