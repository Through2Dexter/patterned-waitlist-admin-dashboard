import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Settings, 
  Tag, 
  DollarSign, 
  FileText, 
  MessageSquare, 
  Activity,
  Plus,
  Edit,
  Trash,
  Eye,
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";

const serviceCategories = [
  {
    id: "1",
    name: "Hair & Beauty",
    description: "Hair styling, coloring, and beauty treatments",
    services: 45,
    status: "active"
  },
  {
    id: "2",
    name: "Wellness",
    description: "Massage, aromatherapy, and wellness services",
    services: 28,
    status: "active"
  },
  {
    id: "3",
    name: "Skincare",
    description: "Facials, treatments, and skincare services",
    services: 32,
    status: "active"
  },
  {
    id: "4",
    name: "Nails",
    description: "Manicures, pedicures, and nail art",
    services: 19,
    status: "active"
  }
];

const supportTickets = [
  {
    id: "T001",
    subject: "Payment processing issue",
    user: "emma.thompson@email.com",
    priority: "high",
    status: "open",
    created: "2024-01-15",
    category: "technical"
  },
  {
    id: "T002",
    subject: "Provider verification delay",
    user: "mike.barbershop@email.com",
    priority: "medium",
    status: "in-progress",
    created: "2024-01-14",
    category: "account"
  },
  {
    id: "T003",
    subject: "Booking cancellation policy",
    user: "sarah.beauty@email.com",
    priority: "low",
    status: "resolved",
    created: "2024-01-13",
    category: "policy"
  }
];

const systemLogs = [
  {
    id: "1",
    timestamp: "2024-01-15 14:30:25",
    level: "info",
    service: "API Gateway",
    message: "Request processed successfully",
    details: "/api/bookings - 200ms"
  },
  {
    id: "2",
    timestamp: "2024-01-15 14:29:12",
    level: "warning",
    service: "Email Service",
    message: "High queue volume detected",
    details: "Queue: 1,250 emails pending"
  },
  {
    id: "3",
    timestamp: "2024-01-15 14:25:08",
    level: "error",
    service: "Payment Gateway",
    message: "Transaction failed",
    details: "Payment ID: px_123456789 - Insufficient funds"
  }
];

export default function AdminTools() {
  const handleAddCategory = () => {
    console.log("Adding new service category");
    // TODO: Implement add category functionality
  };

  const handleUpdatePricing = () => {
    console.log("Updating pricing guidelines");
    // TODO: Implement pricing update functionality
  };

  const handleSavePolicy = () => {
    console.log("Saving policy changes");
    // TODO: Implement policy save functionality
  };

  const handleResolveTicket = (ticketId: string) => {
    console.log(`Resolving ticket: ${ticketId}`);
    // TODO: Implement ticket resolution functionality
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'destructive';
      case 'in-progress': return 'default';
      case 'resolved': return 'secondary';
      default: return 'secondary';
    }
  };

  const getLogLevelColor = (level: string) => {
    switch (level) {
      case 'error': return 'text-red-600';
      case 'warning': return 'text-yellow-600';
      case 'info': return 'text-blue-600';
      default: return 'text-slate-600';
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-brand-secondary">Admin Tools</h1>
        <p className="text-slate-600 mt-1">Manage system settings, categories, and monitor platform health</p>
      </div>

      <Tabs defaultValue="categories" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="categories" data-testid="tab-categories">
            <Tag className="w-4 h-4 mr-2" />
            Categories
          </TabsTrigger>
          <TabsTrigger value="pricing" data-testid="tab-pricing">
            <DollarSign className="w-4 h-4 mr-2" />
            Pricing
          </TabsTrigger>
          <TabsTrigger value="policies" data-testid="tab-policies">
            <FileText className="w-4 h-4 mr-2" />
            Policies
          </TabsTrigger>
          <TabsTrigger value="support" data-testid="tab-support">
            <MessageSquare className="w-4 h-4 mr-2" />
            Support
          </TabsTrigger>
          <TabsTrigger value="monitoring" data-testid="tab-monitoring">
            <Activity className="w-4 h-4 mr-2" />
            Monitoring
          </TabsTrigger>
        </TabsList>

        {/* Service Categories Management */}
        <TabsContent value="categories" className="space-y-6">
          <Card data-testid="service-categories">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold text-brand-secondary">Service Categories</CardTitle>
              <Button onClick={handleAddCategory} data-testid="add-category-button">
                <Plus className="w-4 h-4 mr-2" />
                Add Category
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Services Count</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {serviceCategories.map((category) => (
                    <TableRow key={category.id} data-testid={`category-row-${category.id}`}>
                      <TableCell className="font-medium">{category.name}</TableCell>
                      <TableCell className="max-w-xs truncate">{category.description}</TableCell>
                      <TableCell>{category.services}</TableCell>
                      <TableCell>
                        <Badge variant={category.status === 'active' ? 'default' : 'secondary'}>
                          {category.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" data-testid={`edit-category-${category.id}`}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" data-testid={`delete-category-${category.id}`}>
                            <Trash className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Add New Category Form */}
          <Card data-testid="add-category-form">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-brand-secondary">Add New Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="category-name">Category Name</Label>
                    <Input 
                      id="category-name" 
                      placeholder="Enter category name" 
                      data-testid="category-name-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category-description">Description</Label>
                    <Textarea 
                      id="category-description" 
                      placeholder="Describe the category..." 
                      data-testid="category-description-input"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="category-status">Status</Label>
                    <Select data-testid="category-status-select">
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="pt-6">
                    <Button className="w-full bg-brand-secondary hover:bg-brand-secondary/90" data-testid="save-category-button">
                      Save Category
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pricing Guidelines */}
        <TabsContent value="pricing" className="space-y-6">
          <Card data-testid="pricing-guidelines">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-brand-secondary">Pricing Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="min-service-price">Minimum Service Price</Label>
                    <Input 
                      id="min-service-price" 
                      type="number" 
                      placeholder="0.00" 
                      defaultValue="10.00"
                      data-testid="min-price-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="max-service-price">Maximum Service Price</Label>
                    <Input 
                      id="max-service-price" 
                      type="number" 
                      placeholder="0.00" 
                      defaultValue="500.00"
                      data-testid="max-price-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="platform-commission">Platform Commission (%)</Label>
                    <Input 
                      id="platform-commission" 
                      type="number" 
                      placeholder="0" 
                      max="100"
                      defaultValue="15"
                      data-testid="commission-input"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cancellation-fee">Cancellation Fee (%)</Label>
                    <Input 
                      id="cancellation-fee" 
                      type="number" 
                      placeholder="0" 
                      max="100"
                      defaultValue="25"
                      data-testid="cancellation-fee-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="surge-pricing">Enable Surge Pricing</Label>
                    <div className="flex items-center space-x-2 mt-2">
                      <Switch id="surge-pricing" data-testid="surge-pricing-switch" />
                      <Label htmlFor="surge-pricing" className="text-sm">Allow dynamic pricing during peak hours</Label>
                    </div>
                  </div>
                  <div className="pt-6">
                    <Button 
                      className="w-full bg-brand-secondary hover:bg-brand-secondary/90"
                      onClick={handleUpdatePricing}
                      data-testid="update-pricing-button"
                    >
                      Update Pricing Guidelines
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Terms & Policies */}
        <TabsContent value="policies" className="space-y-6">
          <Card data-testid="terms-policies">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-brand-secondary">Terms & Policies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="terms-of-service">Terms of Service</Label>
                  <Textarea 
                    id="terms-of-service" 
                    rows={8}
                    placeholder="Enter terms of service..." 
                    defaultValue="Welcome to Patterned. By using our platform, you agree to these terms..."
                    data-testid="terms-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="privacy-policy">Privacy Policy</Label>
                  <Textarea 
                    id="privacy-policy" 
                    rows={8}
                    placeholder="Enter privacy policy..." 
                    defaultValue="At Patterned, we respect your privacy and are committed to protecting your personal data..."
                    data-testid="privacy-textarea"
                  />
                </div>
                <div>
                  <Label htmlFor="cancellation-policy">Cancellation Policy</Label>
                  <Textarea 
                    id="cancellation-policy" 
                    rows={6}
                    placeholder="Enter cancellation policy..." 
                    defaultValue="Clients may cancel bookings up to 24 hours before the scheduled appointment..."
                    data-testid="cancellation-textarea"
                  />
                </div>
                <Button 
                  className="w-full bg-brand-secondary hover:bg-brand-secondary/90"
                  onClick={handleSavePolicy}
                  data-testid="save-policies-button"
                >
                  Save Policy Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* User Support */}
        <TabsContent value="support" className="space-y-6">
          <Card data-testid="support-tickets">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-brand-secondary">Support Tickets</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ticket ID</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {supportTickets.map((ticket) => (
                    <TableRow key={ticket.id} data-testid={`ticket-row-${ticket.id}`}>
                      <TableCell className="font-mono text-sm">{ticket.id}</TableCell>
                      <TableCell className="font-medium max-w-xs truncate">{ticket.subject}</TableCell>
                      <TableCell>{ticket.user}</TableCell>
                      <TableCell>
                        <Badge variant={getPriorityColor(ticket.priority)}>
                          {ticket.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(ticket.status)}>
                          {ticket.status.replace('-', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(ticket.created).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" data-testid={`view-ticket-${ticket.id}`}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleResolveTicket(ticket.id)}
                            data-testid={`resolve-ticket-${ticket.id}`}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Monitoring */}
        <TabsContent value="monitoring" className="space-y-6">
          {/* System Health Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card data-testid="api-uptime-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">API Uptime</p>
                    <p className="text-2xl font-bold text-brand-secondary mt-2">99.9%</p>
                    <p className="text-sm text-green-600 mt-1">
                      <CheckCircle className="w-4 h-4 inline mr-1" />
                      Operational
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="response-time-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Avg Response Time</p>
                    <p className="text-2xl font-bold text-brand-secondary mt-2">145ms</p>
                    <p className="text-sm text-green-600 mt-1">
                      <CheckCircle className="w-4 h-4 inline mr-1" />
                      Good
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="error-rate-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Error Rate</p>
                    <p className="text-2xl font-bold text-brand-secondary mt-2">0.1%</p>
                    <p className="text-sm text-green-600 mt-1">
                      <CheckCircle className="w-4 h-4 inline mr-1" />
                      Low
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="active-users-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Active Users</p>
                    <p className="text-2xl font-bold text-brand-secondary mt-2">1,247</p>
                    <p className="text-sm text-green-600 mt-1">
                      <CheckCircle className="w-4 h-4 inline mr-1" />
                      Online now
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
                    <Settings className="w-6 h-6 text-brand-secondary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* System Logs */}
          <Card data-testid="system-logs">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-brand-secondary">Recent System Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {systemLogs.map((log) => (
                  <div key={log.id} className="border border-slate-200 rounded-lg p-4" data-testid={`log-${log.id}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xs font-mono text-slate-500">{log.timestamp}</span>
                          <Badge variant="outline" className={getLogLevelColor(log.level)}>
                            {log.level.toUpperCase()}
                          </Badge>
                          <span className="text-sm font-medium text-slate-700">{log.service}</span>
                        </div>
                        <p className="text-sm text-slate-900 mb-1">{log.message}</p>
                        <p className="text-xs text-slate-500">{log.details}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
