import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Calendar, Star, Users } from "lucide-react";

const activities = [
  {
    id: "1",
    type: "approval",
    message: 'New provider "Luxe Nails" approved',
    time: "2 minutes ago",
    icon: CheckCircle,
    color: "bg-green-100 text-green-600"
  },
  {
    id: "2",
    type: "booking",
    message: "125 new bookings today",
    time: "15 minutes ago",
    icon: Calendar,
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: "3",
    type: "rating",
    message: "Average rating increased to 4.8",
    time: "1 hour ago",
    icon: Star,
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    id: "4",
    type: "users",
    message: "1,250 new user registrations",
    time: "3 hours ago",
    icon: Users,
    color: "bg-brand-primary text-brand-secondary"
  },
];

export default function RecentActivity() {
  return (
    <Card data-testid="recent-activity">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-brand-secondary">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3" data-testid={`activity-${activity.id}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mt-0.5 ${activity.color}`}>
                <activity.icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-900">{activity.message}</p>
                <p className="text-xs text-slate-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
