import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { name: "Mon", bookings: 65 },
  { name: "Tue", bookings: 78 },
  { name: "Wed", bookings: 90 },
  { name: "Thu", bookings: 81 },
  { name: "Fri", bookings: 96 },
  { name: "Sat", bookings: 105 },
  { name: "Sun", bookings: 89 },
];

export default function BookingsChart() {
  return (
    <Card data-testid="bookings-chart">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-brand-secondary">Bookings Over Time</CardTitle>
        <Select defaultValue="7days" data-testid="bookings-chart-filter">
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7days">Last 7 days</SelectItem>
            <SelectItem value="30days">Last 30 days</SelectItem>
            <SelectItem value="3months">Last 3 months</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="bookings" 
                stroke="#442c2e" 
                strokeWidth={2}
                fill="#fddbd0"
                fillOpacity={0.1}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
