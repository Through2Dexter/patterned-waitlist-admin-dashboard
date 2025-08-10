import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { ExternalLink } from "lucide-react";

const data = [
  { name: "Hair & Beauty", value: 35, color: "#fddbd0" },
  { name: "Wellness", value: 25, color: "#fcb69c" },
  { name: "Skincare", value: 20, color: "#442c2e" },
  { name: "Nails", value: 15, color: "#5d4245" },
  { name: "Other", value: 5, color: "#e2e8f0" },
];

export default function RevenueChart() {
  return (
    <Card data-testid="revenue-chart">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-brand-secondary">Revenue by Service Category</CardTitle>
        <button className="text-sm text-slate-600 hover:text-slate-900" data-testid="revenue-chart-expand">
          <ExternalLink className="w-4 h-4" />
        </button>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, "Revenue"]} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
