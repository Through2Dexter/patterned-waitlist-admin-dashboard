import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Edit, Trash, Send, BarChart3, Users } from "lucide-react";
import type { Promotion } from "@shared/schema";

export default function Marketing() {
  const { data: promotions = [], isLoading } = useQuery<Promotion[]>({
    queryKey: ["/api/promotions"],
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-brand-secondary">Marketing & Promotions</h1>
        <p className="text-slate-600 mt-1">Create and manage promotions, track campaign performance</p>
      </div>

      {/* Marketing Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card data-testid="active-campaigns-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Active Campaigns</p>
                <p className="text-2xl font-bold text-brand-secondary mt-2">
                  {promotions.filter(p => p.isActive).length}
                </p>
                <p className="text-sm text-green-600 mt-1">+2 this week</p>
              </div>
              <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-brand-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="reach-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Reach</p>
                <p className="text-2xl font-bold text-brand-secondary mt-2">12,847</p>
                <p className="text-sm text-green-600 mt-1">+15.3% reach</p>
              </div>
              <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-brand-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="conversion-rate-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Conversion Rate</p>
                <p className="text-2xl font-bold text-brand-secondary mt-2">8.4%</p>
                <p className="text-sm text-green-600 mt-1">+1.2% this month</p>
              </div>
              <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-brand-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="notifications-sent-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Notifications Sent</p>
                <p className="text-2xl font-bold text-brand-secondary mt-2">2,156</p>
                <p className="text-sm text-slate-600 mt-1">This month</p>
              </div>
              <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
                <Send className="w-6 h-6 text-brand-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create New Promotion */}
      <Card className="mb-8" data-testid="create-promotion">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            Create New Promotion
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="promotion-title">Promotion Title</Label>
                <Input 
                  id="promotion-title" 
                  placeholder="Enter promotion title" 
                  data-testid="promotion-title-input"
                />
              </div>
              <div>
                <Label htmlFor="discount-percentage">Discount Percentage</Label>
                <Input 
                  id="discount-percentage" 
                  type="number" 
                  placeholder="0" 
                  max="100"
                  data-testid="discount-percentage-input"
                />
              </div>
              <div>
                <Label htmlFor="target-audience">Target Audience</Label>
                <Select data-testid="target-audience-select">
                  <SelectTrigger>
                    <SelectValue placeholder="Select target audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="new">New Users</SelectItem>
                    <SelectItem value="loyal">Loyal Customers</SelectItem>
                    <SelectItem value="inactive">Inactive Users</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="promotion-description">Description</Label>
                <Textarea 
                  id="promotion-description" 
                  placeholder="Describe your promotion..." 
                  data-testid="promotion-description-input"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="valid-from">Valid From</Label>
                  <Input 
                    id="valid-from" 
                    type="date" 
                    data-testid="valid-from-input"
                  />
                </div>
                <div>
                  <Label htmlFor="valid-to">Valid To</Label>
                  <Input 
                    id="valid-to" 
                    type="date" 
                    data-testid="valid-to-input"
                  />
                </div>
              </div>
              <Button className="w-full bg-brand-secondary hover:bg-brand-secondary/90" data-testid="create-promotion-button">
                Create Promotion
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Push Notification Center */}
      <Card className="mb-8" data-testid="notification-center">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary flex items-center">
            <Send className="w-5 h-5 mr-2" />
            Push Notification Center
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div>
                <Label htmlFor="notification-title">Notification Title</Label>
                <Input 
                  id="notification-title" 
                  placeholder="Enter notification title" 
                  data-testid="notification-title-input"
                />
              </div>
              <div>
                <Label htmlFor="notification-message">Message</Label>
                <Textarea 
                  id="notification-message" 
                  placeholder="Write your notification message..." 
                  data-testid="notification-message-input"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="notification-audience">Audience</Label>
                <Select data-testid="notification-audience-select">
                  <SelectTrigger>
                    <SelectValue placeholder="Select audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="clients">Clients Only</SelectItem>
                    <SelectItem value="providers">Providers Only</SelectItem>
                    <SelectItem value="location">By Location</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="send-time">Send Time</Label>
                <Select data-testid="send-time-select">
                  <SelectTrigger>
                    <SelectValue placeholder="When to send" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="now">Send Now</SelectItem>
                    <SelectItem value="scheduled">Schedule</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full bg-brand-secondary hover:bg-brand-secondary/90" data-testid="send-notification-button">
                Send Notification
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Promotions */}
      <Card data-testid="promotions-table">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-brand-secondary">Active Promotions</CardTitle>
          <Button size="sm" variant="outline" data-testid="view-all-promotions">
            View All
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div>Loading promotions...</div>
          ) : promotions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-500">No promotions found</p>
              <p className="text-sm text-slate-400 mt-1">Create your first promotion to get started</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Discount</TableHead>
                  <TableHead>Valid Period</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Performance</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {promotions.map((promotion) => (
                  <TableRow key={promotion.id} data-testid={`promotion-row-${promotion.id}`}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{promotion.title}</div>
                        <div className="text-sm text-slate-500 truncate max-w-xs">
                          {promotion.description}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {promotion.discountPercentage}% OFF
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{new Date(promotion.validFrom).toLocaleDateString()}</div>
                        <div className="text-slate-500">
                          to {new Date(promotion.validTo).toLocaleDateString()}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={promotion.isActive ? 'default' : 'secondary'}>
                        {promotion.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="text-green-600">+24 conversions</div>
                        <div className="text-slate-500">8.2% rate</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" data-testid={`edit-promotion-${promotion.id}`}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`analytics-promotion-${promotion.id}`}>
                          <BarChart3 className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`delete-promotion-${promotion.id}`}>
                          <Trash className="w-4 h-4" />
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
