import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Users,
  Calendar,
  Star,
  DollarSign,
  Megaphone,
  FileText,
  Settings,
  Check,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { name: "User Management", href: "/users", icon: Users },
  { name: "Bookings & Services", href: "/bookings", icon: Calendar },
  { name: "Ratings & Reviews", href: "/reviews", icon: Star },
  { name: "Revenue Analytics", href: "/revenue", icon: DollarSign },
  { name: "Marketing", href: "/marketing", icon: Megaphone },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Admin Tools", href: "/admin-tools", icon: Settings },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 bg-white shadow-lg border-r border-slate-200 fixed h-full z-50">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-brand-secondary rounded-full flex items-center justify-center relative">
            <span className="text-white font-bold text-lg">P</span>
            <Check className="text-brand-primary w-4 h-4 absolute -bottom-1 -right-1" />
          </div>
          <div>
            <h1 className="font-semibold text-xl text-brand-secondary">
              Patterned
            </h1>
            <p className="text-xs text-slate-500">Admin Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive =
              location === item.href ||
              (item.href === "/dashboard" && location === "/");
            return (
              <li key={item.name}>
                <Link href={item.href}>
                  <a
                    className={cn(
                      "nav-item flex items-center px-4 py-3 rounded-lg font-medium transition-colors",
                      isActive
                        ? "bg-brand-secondary text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    )}
                    data-testid={`nav-${item.href.slice(1) || "dashboard"}`}
                  >
                    <item.icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </a>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
