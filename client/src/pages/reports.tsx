import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Download, FileText, Mail, Calendar, TrendingUp, Users, DollarSign, Star } from "lucide-react";

const reportTypes = [
  {
    id: "monthly-activity",
    name: "Monthly Activity",
    description: "User engagement and platform activity metrics",
    lastGenerated: "2024-01-15",
    format: "PDF",
    icon: TrendingUp
  },
  {
    id: "revenue-statements",
    name: "Revenue Statements",
    description: "Financial performance and transaction summaries",
    lastGenerated: "2024-01-14",
    format: "CSV",
    icon: DollarSign
  },
  {
    id: "user-growth",
    name: "User Growth",
    description: "Client and provider registration analytics",
    lastGenerated: "2024-01-13",
    format: "PDF",
    icon: Users
  },
  {
    id: "ratings-reviews",
    name: "Ratings & Reviews Summary",
    description: "Service quality and satisfaction metrics",
    lastGenerated: "2024-01-12",
    format: "CSV",
    icon: Star
  }
];

const scheduledReports = [
  {
    id: "1",
    name: "Weekly Performance Summary",
    frequency: "Weekly",
    recipients: "admin@patterned.com",
    nextSend: "2024-01-22",
    status: "active"
  },
  {
    id: "2",
    name: "Monthly Revenue Report",
    frequency: "Monthly",
    recipients: "finance@patterned.com, ceo@patterned.com",
    nextSend: "2024-02-01",
    status: "active"
  },
  {
    id: "3",
    name: "Quarterly User Analytics",
    frequency: "Quarterly",
    recipients: "marketing@patterned.com",
    nextSend: "2024-04-01",
    status: "paused"
  }
];

export default function Reports() {
  const handleDownloadReport = (reportId: string, format: string) => {
    console.log(`Downloading ${reportId} as ${format}`);
    // TODO: Implement actual report download functionality
  };

  const handleScheduleReport = () => {
    console.log("Scheduling new report");
    // TODO: Implement report scheduling functionality
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-brand-secondary">Reports & Data Export</h1>
        <p className="text-slate-600 mt-1">Download reports and manage automated email notifications</p>
      </div>

      {/* Quick Report Generation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {reportTypes.map((report) => (
          <Card key={report.id} className="hover:shadow-md transition-shadow" data-testid={`report-card-${report.id}`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
                  <report.icon className="w-6 h-6 text-brand-secondary" />
                </div>
                <Badge variant="secondary">{report.format}</Badge>
              </div>
              <h3 className="font-semibold text-brand-secondary mb-2">{report.name}</h3>
              <p className="text-sm text-slate-600 mb-4">{report.description}</p>
              <div className="space-y-2">
                <p className="text-xs text-slate-500">
                  Last generated: {new Date(report.lastGenerated).toLocaleDateString()}
                </p>
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    className="flex-1 bg-brand-secondary hover:bg-brand-secondary/90"
                    onClick={() => handleDownloadReport(report.id, 'PDF')}
                    data-testid={`download-pdf-${report.id}`}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    PDF
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => handleDownloadReport(report.id, 'CSV')}
                    data-testid={`download-csv-${report.id}`}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    CSV
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Custom Report Generator */}
      <Card className="mb-8" data-testid="custom-report-generator">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary flex items-center">
            <FileText className="w-5 h-5 mr-2" />
            Custom Report Generator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="report-type">Report Type</Label>
                <Select data-testid="custom-report-type">
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="analytics">Analytics Dashboard</SelectItem>
                    <SelectItem value="financial">Financial Summary</SelectItem>
                    <SelectItem value="user-activity">User Activity</SelectItem>
                    <SelectItem value="service-performance">Service Performance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="date-range">Date Range</Label>
                <Select data-testid="custom-report-range">
                  <SelectTrigger>
                    <SelectValue placeholder="Select date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="last-7-days">Last 7 days</SelectItem>
                    <SelectItem value="last-30-days">Last 30 days</SelectItem>
                    <SelectItem value="last-3-months">Last 3 months</SelectItem>
                    <SelectItem value="last-year">Last year</SelectItem>
                    <SelectItem value="custom">Custom range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="format">Export Format</Label>
                <Select data-testid="custom-report-format">
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Document</SelectItem>
                    <SelectItem value="csv">CSV Spreadsheet</SelectItem>
                    <SelectItem value="xlsx">Excel Workbook</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="filters">Additional Filters</Label>
                <Select data-testid="custom-report-filters">
                  <SelectTrigger>
                    <SelectValue placeholder="Apply filters" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No filters</SelectItem>
                    <SelectItem value="location">By location</SelectItem>
                    <SelectItem value="service-category">By service category</SelectItem>
                    <SelectItem value="user-type">By user type</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="email-delivery">Email Delivery</Label>
                <Input 
                  id="email-delivery" 
                  type="email" 
                  placeholder="Enter email address" 
                  data-testid="custom-report-email"
                />
              </div>
              <div className="pt-6">
                <Button 
                  className="w-full bg-brand-secondary hover:bg-brand-secondary/90"
                  onClick={handleScheduleReport}
                  data-testid="generate-custom-report"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Automated Email Reports */}
      <Card className="mb-8" data-testid="automated-reports">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary flex items-center">
            <Mail className="w-5 h-5 mr-2" />
            Automated Email Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Name</TableHead>
                <TableHead>Frequency</TableHead>
                <TableHead>Recipients</TableHead>
                <TableHead>Next Send</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scheduledReports.map((report) => (
                <TableRow key={report.id} data-testid={`scheduled-report-${report.id}`}>
                  <TableCell className="font-medium">{report.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      <Calendar className="w-3 h-3 mr-1" />
                      {report.frequency}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-xs truncate">{report.recipients}</TableCell>
                  <TableCell>{new Date(report.nextSend).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge variant={report.status === 'active' ? 'default' : 'secondary'}>
                      {report.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" data-testid={`edit-scheduled-${report.id}`}>
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" data-testid={`pause-scheduled-${report.id}`}>
                        {report.status === 'active' ? 'Pause' : 'Resume'}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Schedule New Report */}
      <Card data-testid="schedule-new-report">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary">Schedule New Automated Report</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="new-report-name">Report Name</Label>
                <Input 
                  id="new-report-name" 
                  placeholder="Enter report name" 
                  data-testid="new-report-name-input"
                />
              </div>
              <div>
                <Label htmlFor="new-report-type">Report Type</Label>
                <Select data-testid="new-report-type-select">
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly-summary">Monthly Summary</SelectItem>
                    <SelectItem value="weekly-performance">Weekly Performance</SelectItem>
                    <SelectItem value="quarterly-analytics">Quarterly Analytics</SelectItem>
                    <SelectItem value="revenue-tracking">Revenue Tracking</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="new-report-frequency">Frequency</Label>
                <Select data-testid="new-report-frequency-select">
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="new-report-recipients">Email Recipients</Label>
                <Input 
                  id="new-report-recipients" 
                  placeholder="Enter email addresses (comma separated)" 
                  data-testid="new-report-recipients-input"
                />
              </div>
              <div>
                <Label htmlFor="new-report-format">Format</Label>
                <Select data-testid="new-report-format-select">
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF</SelectItem>
                    <SelectItem value="csv">CSV</SelectItem>
                    <SelectItem value="xlsx">Excel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2 pt-6">
                <Switch id="auto-enable" data-testid="auto-enable-switch" />
                <Label htmlFor="auto-enable">Enable immediately</Label>
              </div>
              <Button 
                className="w-full bg-brand-secondary hover:bg-brand-secondary/90"
                data-testid="schedule-report-button"
              >
                Schedule Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
