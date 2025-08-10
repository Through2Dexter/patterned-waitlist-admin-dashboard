import { useQuery } from "@tanstack/react-query";
import KPICard from "@/components/dashboard/kpi-card";
import BookingsChart from "@/components/dashboard/bookings-chart";
import RevenueChart from "@/components/dashboard/revenue-chart";
import TopProviders from "@/components/dashboard/top-providers";
import ServicePerformance from "@/components/dashboard/service-performance";
import RecentActivity from "@/components/dashboard/recent-activity";
import QuickActions from "@/components/dashboard/quick-actions";
import SystemStatus from "@/components/dashboard/system-status";
import { Button } from "@/components/ui/button";
import { Users, UserPlus, Calendar, DollarSign, Mail } from "lucide-react";

const timeFilters = ["Today", "Week", "Month", "Year"];

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {/* Time Filter Controls */}
      <div className="mb-8">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-slate-700">Time Period:</span>
          <div className="flex bg-slate-100 rounded-lg p-1">
            {timeFilters.map((filter, index) => (
              <Button
                key={filter}
                variant={index === 0 ? "default" : "ghost"}
                size="sm"
                className={index === 0 ? "bg-brand-secondary text-white" : "text-slate-600 hover:text-slate-900"}
                data-testid={`time-filter-${filter.toLowerCase()}`}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
        <KPICard
          title="Total Active Users"
          value={stats?.totalUsers?.toLocaleString() || "0"}
          change="+12.5% from last week"
          isPositive={true}
          icon={Users}
        />
        <KPICard
          title="New Signups"
          value={stats?.newSignups?.toLocaleString() || "0"}
          change="+8.2% today"
          isPositive={true}
          icon={UserPlus}
        />
        <KPICard
          title="Total Bookings"
          value={stats?.totalBookings?.toLocaleString() || "0"}
          change="+15.3% this month"
          isPositive={true}
          icon={Calendar}
        />
        <KPICard
          title="Revenue Generated"
          value={`$${stats?.totalRevenue?.toLocaleString() || "0"}`}
          change="+22.1% this month"
          isPositive={true}
          icon={DollarSign}
        />
        <KPICard
          title="Total Waitlisters"
          value={stats?.totalWaitlisters?.toLocaleString() || "0"}
          change="+5 this week"
          isPositive={true}
          icon={Mail}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <BookingsChart />
        <RevenueChart />
      </div>

      {/* Additional Dashboard Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <TopProviders />
        <ServicePerformance />
        <RecentActivity />
      </div>

      {/* Quick Actions and Status Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <QuickActions />
        <SystemStatus />
      </div>
    </div>
  );
}
