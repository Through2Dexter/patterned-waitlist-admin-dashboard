import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Star, CheckCircle, X, MessageCircle } from "lucide-react";
import type { Review } from "@shared/schema";

const ratingDistribution = [
  { name: "5 Stars", value: 45, color: "#22c55e" },
  { name: "4 Stars", value: 30, color: "#84cc16" },
  { name: "3 Stars", value: 15, color: "#eab308" },
  { name: "2 Stars", value: 7, color: "#f97316" },
  { name: "1 Star", value: 3, color: "#ef4444" },
];

export default function Reviews() {
  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews"],
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-brand-secondary">Ratings & Reviews Management</h1>
        <p className="text-slate-600 mt-1">Centralized hub to manage feedback</p>
      </div>

      {/* Rating Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card data-testid="rating-distribution">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-brand-secondary">Rating Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ratingDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {ratingDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value}%`, "Reviews"]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="rating-stats">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-brand-secondary">Rating Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Average Rating</span>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-lg font-semibold">4.6</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Total Reviews</span>
                <span className="text-lg font-semibold">{reviews.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Flagged Reviews</span>
                <span className="text-lg font-semibold text-red-600">
                  {reviews.filter(r => r.flagged).length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">This Month</span>
                <span className="text-lg font-semibold text-green-600">+12.5%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6" data-testid="review-filters">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary">Filter Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Star Rating</label>
              <Select data-testid="filter-rating">
                <SelectTrigger>
                  <SelectValue placeholder="All ratings" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All ratings</SelectItem>
                  <SelectItem value="5">5 Stars</SelectItem>
                  <SelectItem value="4">4 Stars</SelectItem>
                  <SelectItem value="3">3 Stars</SelectItem>
                  <SelectItem value="2">2 Stars</SelectItem>
                  <SelectItem value="1">1 Star</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Service Category</label>
              <Select data-testid="filter-service">
                <SelectTrigger>
                  <SelectValue placeholder="All services" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All services</SelectItem>
                  <SelectItem value="hair">Hair & Beauty</SelectItem>
                  <SelectItem value="wellness">Wellness</SelectItem>
                  <SelectItem value="skincare">Skincare</SelectItem>
                  <SelectItem value="nails">Nails</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Status</label>
              <Select data-testid="filter-status">
                <SelectTrigger>
                  <SelectValue placeholder="All reviews" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All reviews</SelectItem>
                  <SelectItem value="flagged">Flagged</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">Date</label>
              <Select data-testid="filter-date">
                <SelectTrigger>
                  <SelectValue placeholder="All time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This week</SelectItem>
                  <SelectItem value="month">This month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Reviews Feed */}
      <Card data-testid="reviews-table">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary">Recent Reviews Feed</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div>Loading reviews...</div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-500">No reviews found</p>
              <p className="text-sm text-slate-400 mt-1">Reviews will appear here when they are submitted</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rating</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead>Comment</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reviews.map((review) => (
                  <TableRow key={review.id} data-testid={`review-row-${review.id}`}>
                    <TableCell>
                      <div className="flex space-x-1">
                        {renderStars(review.rating)}
                      </div>
                    </TableCell>
                    <TableCell>{review.clientId}</TableCell>
                    <TableCell>{review.providerId}</TableCell>
                    <TableCell className="max-w-xs truncate">
                      {review.comment || 'No comment'}
                    </TableCell>
                    <TableCell>
                      {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : 'N/A'}
                    </TableCell>
                    <TableCell>
                      <Badge variant={review.flagged ? 'destructive' : 'default'}>
                        {review.flagged ? 'Flagged' : 'Approved'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" data-testid={`approve-review-${review.id}`}>
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`remove-review-${review.id}`}>
                          <X className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`contact-review-${review.id}`}>
                          <MessageCircle className="w-4 h-4" />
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
