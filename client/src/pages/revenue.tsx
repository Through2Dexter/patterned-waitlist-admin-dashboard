import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, DollarSign, CreditCard, Users } from "lucide-react";
import type { Payment, Provider } from "@shared/schema";

const revenueData = [
  { category: "Hair & Beauty", revenue: 35000 },
  { category: "Wellness", revenue: 25000 },
  { category: "Skincare", revenue: 20000 },
  { category: "Nails", revenue: 15000 },
  { category: "Other", revenue: 5000 },
];

export default function Revenue() {
  const { data: payments = [], isLoading: paymentsLoading } = useQuery<Payment[]>({
    queryKey: ["/api/payments"],
  });

  const { data: providers = [], isLoading: providersLoading } = useQuery<Provider[]>({
    queryKey: ["/api/providers"],
  });

  const totalRevenue = payments.reduce((sum, payment) => sum + parseFloat(payment.amount), 0);
  const successfulPayments = payments.filter(p => p.status === 'successful');
  const averageTransaction = successfulPayments.length > 0 
    ? totalRevenue / successfulPayments.length 
    : 0;

  const topEarningProviders = providers
    .sort((a, b) => parseFloat(b.revenueGenerated) - parseFloat(a.revenueGenerated))
    .slice(0, 5);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-brand-secondary">Revenue & Payment Analytics</h1>
        <p className="text-slate-600 mt-1">Financial tracking and transparency</p>
      </div>

      {/* Revenue Overview KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card data-testid="total-revenue-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Revenue</p>
                <p className="text-2xl font-bold text-brand-secondary mt-2">
                  ${totalRevenue.toFixed(2)}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  <TrendingUp className="w-4 h-4 inline mr-1" />
                  +15.3% this month
                </p>
              </div>
              <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-brand-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="avg-transaction-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Avg Transaction</p>
                <p className="text-2xl font-bold text-brand-secondary mt-2">
                  ${averageTransaction.toFixed(2)}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  <TrendingUp className="w-4 h-4 inline mr-1" />
                  +8.2% this week
                </p>
              </div>
              <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-brand-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="total-transactions-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Transactions</p>
                <p className="text-2xl font-bold text-brand-secondary mt-2">
                  {payments.length.toLocaleString()}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  <TrendingUp className="w-4 h-4 inline mr-1" />
                  +22.1% this month
                </p>
              </div>
              <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-brand-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="earning-providers-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Earning Providers</p>
                <p className="text-2xl font-bold text-brand-secondary mt-2">
                  {providers.filter(p => parseFloat(p.revenueGenerated) > 0).length}
                </p>
                <p className="text-sm text-green-600 mt-1">
                  <TrendingUp className="w-4 h-4 inline mr-1" />
                  +5.1% this month
                </p>
              </div>
              <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-brand-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue by Category Chart */}
      <Card className="mb-8" data-testid="revenue-by-category">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-brand-secondary">Revenue by Service Category</CardTitle>
          <Select defaultValue="month" data-testid="revenue-period-filter">
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]} />
                <Bar dataKey="revenue" fill="#fddbd0" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Top Earning Providers and Transaction Log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card data-testid="top-earning-providers">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-brand-secondary">Top Earning Providers</CardTitle>
          </CardHeader>
          <CardContent>
            {providersLoading ? (
              <div>Loading providers...</div>
            ) : (
              <div className="space-y-4">
                {topEarningProviders.map((provider, index) => (
                  <div key={provider.id} className="flex items-center justify-between" data-testid={`top-provider-${index + 1}`}>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
                        <span className="text-brand-secondary font-medium text-sm">
                          {index + 1}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-brand-secondary">{provider.name}</p>
                        <p className="text-sm text-slate-600">{provider.services?.[0] || 'Provider'}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-brand-secondary">
                        ${parseFloat(provider.revenueGenerated).toFixed(2)}
                      </p>
                      <p className="text-sm text-slate-600">
                        {provider.totalBookings} bookings
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card data-testid="recent-transactions">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-brand-secondary">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            {paymentsLoading ? (
              <div>Loading transactions...</div>
            ) : payments.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-slate-500">No transactions found</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-80 overflow-y-auto">
                {payments.slice(0, 10).map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between border-b border-slate-100 pb-4" data-testid={`transaction-${payment.id}`}>
                    <div>
                      <p className="font-medium text-slate-900">${parseFloat(payment.amount).toFixed(2)}</p>
                      <p className="text-sm text-slate-600">{payment.paymentMethod}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={
                        payment.status === 'successful' ? 'default' :
                        payment.status === 'failed' ? 'destructive' :
                        'secondary'
                      }>
                        {payment.status}
                      </Badge>
                      <p className="text-xs text-slate-500 mt-1">
                        {payment.createdAt ? new Date(payment.createdAt).toLocaleDateString() : 'N/A'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Transaction Log Table */}
      <Card data-testid="transaction-log">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary">Transaction Log</CardTitle>
        </CardHeader>
        <CardContent>
          {paymentsLoading ? (
            <div>Loading transaction log...</div>
          ) : payments.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-500">No transactions found</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payment ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id} data-testid={`payment-row-${payment.id}`}>
                    <TableCell className="font-mono text-sm">{payment.id}</TableCell>
                    <TableCell>
                      {payment.createdAt ? new Date(payment.createdAt).toLocaleDateString() : 'N/A'}
                    </TableCell>
                    <TableCell className="font-medium">
                      ${parseFloat(payment.amount).toFixed(2)}
                    </TableCell>
                    <TableCell>{payment.paymentMethod}</TableCell>
                    <TableCell>
                      <Badge variant={
                        payment.status === 'successful' ? 'default' :
                        payment.status === 'failed' ? 'destructive' :
                        'secondary'
                      }>
                        {payment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline" data-testid={`view-payment-${payment.id}`}>
                        View Details
                      </Button>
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
