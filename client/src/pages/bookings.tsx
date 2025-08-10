import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Eye, RotateCcw, X } from "lucide-react";
import type { Booking } from "@shared/schema";

export default function Bookings() {
  const { data: bookings = [], isLoading } = useQuery<Booking[]>({
    queryKey: ["/api/bookings"],
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'default';
      case 'upcoming':
        return 'secondary';
      case 'canceled':
        return 'destructive';
      case 'no_show':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-brand-secondary">Service & Booking Management</h1>
        <p className="text-slate-600 mt-1">Track and manage service transactions</p>
      </div>

      {/* Filters */}
      <Card className="mb-6" data-testid="booking-filters">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Status</label>
              <Select data-testid="filter-status">
                <SelectTrigger>
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="canceled">Canceled</SelectItem>
                  <SelectItem value="no_show">No Show</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Service Category</label>
              <Select data-testid="filter-category">
                <SelectTrigger>
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  <SelectItem value="hair">Hair & Beauty</SelectItem>
                  <SelectItem value="wellness">Wellness</SelectItem>
                  <SelectItem value="skincare">Skincare</SelectItem>
                  <SelectItem value="nails">Nails</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Date Range</label>
              <Input type="date" data-testid="filter-date" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Search</label>
              <Input placeholder="Search bookings..." data-testid="filter-search" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Booking Feed */}
      <Card data-testid="bookings-table">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-brand-secondary">Live Booking Feed</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-slate-600">Real-time</span>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div>Loading bookings...</div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-500">No bookings found</p>
              <p className="text-sm text-slate-400 mt-1">Bookings will appear here when they are created</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((booking) => (
                  <TableRow key={booking.id} data-testid={`booking-row-${booking.id}`}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{booking.serviceName}</div>
                        <div className="text-sm text-slate-500">{booking.serviceCategory}</div>
                      </div>
                    </TableCell>
                    <TableCell>{booking.clientId}</TableCell>
                    <TableCell>{booking.providerId}</TableCell>
                    <TableCell>
                      {booking.dateTime ? new Date(booking.dateTime).toLocaleString() : 'N/A'}
                    </TableCell>
                    <TableCell>${parseFloat(booking.price).toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(booking.status || 'upcoming')}>
                        {booking.status?.replace('_', ' ') || 'upcoming'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" data-testid={`view-booking-${booking.id}`}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`reschedule-booking-${booking.id}`}>
                          <RotateCcw className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`cancel-booking-${booking.id}`}>
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
