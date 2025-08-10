import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const statusItems = [
  { name: "API Status", status: "Operational", color: "bg-green-500" },
  { name: "Database", status: "Healthy", color: "bg-green-500" },
  { name: "Payment Gateway", status: "Active", color: "bg-green-500" },
  { name: "Email Service", status: "Degraded", color: "bg-yellow-500" },
];

export default function SystemStatus() {
  return (
    <Card data-testid="system-status">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-brand-secondary">System Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {statusItems.map((item) => (
            <div key={item.name} className="flex items-center justify-between" data-testid={`status-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${item.color}`} />
                <span className="text-sm font-medium text-slate-700">{item.name}</span>
              </div>
              <span className={`text-sm ${
                item.status === "Operational" || item.status === "Healthy" || item.status === "Active" 
                  ? "text-green-600" 
                  : "text-yellow-600"
              }`}>
                {item.status}
              </span>
            </div>
          ))}
          
          <div className="mt-6 p-3 bg-slate-50 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Server Load</span>
              <span className="font-medium text-slate-900">68%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
              <div 
                className="h-2 rounded-full bg-brand-primary transition-all duration-300"
                style={{ width: "68%" }}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
