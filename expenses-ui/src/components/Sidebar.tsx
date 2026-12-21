import { Link, useLocation } from "@tanstack/react-router";
import { ROUTES } from "../routes/routes";
import { Home, CreditCard, Tag } from "lucide-react";
import { NewExpenseModal } from "./NewExpenseModal";
import { useExpenseModalStore } from "../lib/stores/expenseModalStore";

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  onNavigate?: () => void;
}

const navItems: NavItem[] = [
  { label: "Home", to: ROUTES.HOME, icon: <Home size={18} /> },
  { label: "Payment Methods", to: ROUTES.PAYMENT_METHODS, icon: <CreditCard size={18} /> },
  { label: "Categories", to: ROUTES.CATEGORIES, icon: <Tag size={18} /> },
];

export function Sidebar({ onNavigate }: SidebarProps) {
  const location = useLocation();
  const {
    isOpen,
    defaultRecurrentExpenseId,
    defaultCategoryId,
    defaultSubcategoryId,
    onSuccess,
    openModal,
    closeModal,
  } = useExpenseModalStore();

  const handleOpenChange = (open: boolean) => {
    if (open) {
      openModal();
    } else {
      closeModal();
    }
  };

  return (
    <aside className="flex flex-col w-64 max-w-[85vw] h-full bg-sidebar text-sidebar-foreground border-r border-sidebar-border overflow-y-auto">
      <div className="px-6 py-5 border-b border-sidebar-border">
        <h1 className="text-lg font-semibold tracking-tight">Expenses</h1>
      </div>
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.to === ROUTES.HOME
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={onNavigate}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="px-3 py-4 border-t border-sidebar-border shrink-0">
        <NewExpenseModal
          open={isOpen}
          onOpenChange={handleOpenChange}
          defaultRecurrentExpenseId={defaultRecurrentExpenseId}
          defaultCategoryId={defaultCategoryId}
          defaultSubcategoryId={defaultSubcategoryId}
          onSuccess={onSuccess}
        />
      </div>
    </aside>
  );
}
