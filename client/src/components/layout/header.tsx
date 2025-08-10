import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-slate-200 px-8 py-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-brand-secondary">Analytics Dashboard</h2>
          <p className="text-slate-600 mt-1">Welcome back, Admin. Here's what's happening with Patterned today.</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <Input 
              type="text" 
              placeholder="Search..." 
              className="pl-10 pr-4 py-2 w-64 focus:ring-2 focus:ring-primary focus:border-primary"
              data-testid="search-input"
            />
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-8 h-8 bg-brand-secondary rounded-full flex items-center justify-center">
              <span className="text-white font-medium">A</span>
            </div>
            <span className="text-slate-700">Admin User</span>
          </div>
        </div>
      </div>
    </header>
  );
}
