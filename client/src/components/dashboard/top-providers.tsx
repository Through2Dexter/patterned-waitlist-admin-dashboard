import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import type { Provider } from "@shared/schema";

export default function TopProviders() {
  const { data: providers = [], isLoading } = useQuery<Provider[]>({
    queryKey: ["/api/providers"],
  });

  const topProviders = providers
    .sort((a, b) => parseFloat(b.averageRating) - parseFloat(a.averageRating))
    .slice(0, 3);

  if (isLoading) {
    return <Card><CardContent className="p-6">Loading...</CardContent></Card>;
  }

  return (
    <Card data-testid="top-providers">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-brand-secondary">Top Rated Providers</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topProviders.map((provider) => (
            <div key={provider.id} className="flex items-center justify-between" data-testid={`provider-${provider.id}`}>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center">
                  <span className="text-brand-secondary font-medium text-sm">
                    {provider.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-brand-secondary">{provider.name}</p>
                  <p className="text-sm text-slate-600">{provider.services?.[0] || 'Service Provider'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-medium">{provider.averageRating}</span>
              </div>
            </div>
          ))}
        </div>
        <Button 
          variant="outline" 
          className="w-full mt-4"
          data-testid="view-all-providers"
        >
          View All Providers
        </Button>
      </CardContent>
    </Card>
  );
}
