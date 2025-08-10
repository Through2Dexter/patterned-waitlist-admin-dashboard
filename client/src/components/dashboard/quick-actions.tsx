import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserCheck, Download, Bell, BarChart } from "lucide-react";

const actions = [
  {
    title: "Approve Providers",
    description: "12 pending",
    icon: UserCheck,
    action: "handleApproveProviders"
  },
  {
    title: "Export Data",
    description: "Generate report",
    icon: Download,
    action: "handleExportData"
  },
  {
    title: "Send Notifications",
    description: "Broadcast",
    icon: Bell,
    action: "handleSendNotifications"
  },
  {
    title: "View Reports",
    description: "Analytics",
    icon: BarChart,
    action: "handleViewReports"
  },
];

export default function QuickActions() {
  const handleAction = (action: string) => {
    console.log(`Executing action: ${action}`);
    // TODO: Implement actual action handlers
  };

  return (
    <Card data-testid="quick-actions">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-brand-secondary">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => (
            <Button
              key={action.action}
              variant="outline"
              className="flex flex-col items-center justify-center p-4 h-auto hover:border-brand-primary hover:bg-slate-50"
              onClick={() => handleAction(action.action)}
              data-testid={`action-${action.action.replace('handle', '').toLowerCase()}`}
            >
              <action.icon className="w-6 h-6 text-brand-secondary mb-2" />
              <p className="text-sm font-medium text-slate-700">{action.title}</p>
              <p className="text-xs text-slate-500">{action.description}</p>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
