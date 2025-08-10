import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, AlertTriangle, Ban } from "lucide-react";
import type { Client, Provider } from "@shared/schema";

export default function Users() {
  const { data: clients = [], isLoading: clientsLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const { data: providers = [], isLoading: providersLoading } = useQuery<Provider[]>({
    queryKey: ["/api/providers"],
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-brand-secondary">User Management</h1>
        <p className="text-slate-600 mt-1">Monitor and manage all platform users</p>
      </div>

      {/* Clients Table */}
      <Card className="mb-8" data-testid="clients-table">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary">Clients</CardTitle>
        </CardHeader>
        <CardContent>
          {clientsLoading ? (
            <div>Loading clients...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Bookings</TableHead>
                  <TableHead>Avg Rating</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clients.map((client) => (
                  <TableRow key={client.id} data-testid={`client-row-${client.id}`}>
                    <TableCell className="font-medium">{client.name}</TableCell>
                    <TableCell>{client.email}</TableCell>
                    <TableCell>{client.location || 'N/A'}</TableCell>
                    <TableCell>{client.completedBookings}</TableCell>
                    <TableCell>{client.averageRating}</TableCell>
                    <TableCell>
                      <Badge variant={client.status === 'active' ? 'default' : 'destructive'}>
                        {client.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" data-testid={`view-client-${client.id}`}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`warn-client-${client.id}`}>
                          <AlertTriangle className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`suspend-client-${client.id}`}>
                          <Ban className="w-4 h-4" />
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

      {/* Providers Table */}
      <Card data-testid="providers-table">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-brand-secondary">Providers</CardTitle>
        </CardHeader>
        <CardContent>
          {providersLoading ? (
            <div>Loading providers...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name/Business</TableHead>
                  <TableHead>Services</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Bookings</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {providers.map((provider) => (
                  <TableRow key={provider.id} data-testid={`provider-row-${provider.id}`}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{provider.name}</div>
                        {provider.businessName && (
                          <div className="text-sm text-slate-500">{provider.businessName}</div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {provider.services?.slice(0, 2).map((service, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                        {provider.services && provider.services.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{provider.services.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{provider.averageRating}</TableCell>
                    <TableCell>{provider.totalBookings}</TableCell>
                    <TableCell>${parseFloat(provider.revenueGenerated).toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          provider.status === 'active' ? 'default' :
                          provider.status === 'pending_verification' ? 'secondary' :
                          'destructive'
                        }
                      >
                        {provider.status.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" data-testid={`view-provider-${provider.id}`}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`warn-provider-${provider.id}`}>
                          <AlertTriangle className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`suspend-provider-${provider.id}`}>
                          <Ban className="w-4 h-4" />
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
