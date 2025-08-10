import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: LucideIcon;
}

export default function KPICard({ title, value, change, isPositive, icon: Icon }: KPICardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow" data-testid={`kpi-card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-600">{title}</p>
            <p className="text-2xl font-bold text-brand-secondary mt-2" data-testid={`kpi-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
              {value}
            </p>
            <p className={`text-sm mt-1 flex items-center ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
              {change}
            </p>
          </div>
          <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6 text-brand-secondary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
