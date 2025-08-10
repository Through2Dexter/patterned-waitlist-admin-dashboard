import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const serviceData = [
  { name: "Hair & Beauty", progress: 78, change: "+18%" },
  { name: "Wellness", progress: 65, change: "+12%" },
  { name: "Skincare", progress: 52, change: "+8%" },
  { name: "Nails", progress: 43, change: "+5%" },
];

export default function ServicePerformance() {
  return (
    <Card data-testid="service-performance">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-brand-secondary">Service Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {serviceData.map((service, index) => (
            <div key={service.name} data-testid={`service-${service.name.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">{service.name}</span>
                <span className="text-sm text-green-600 font-medium">{service.change}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === 0 ? 'bg-brand-primary' :
                    index === 1 ? 'bg-brand-primary' :
                    index === 2 ? 'bg-brand-secondary' :
                    'bg-brand-secondary-light'
                  }`}
                  style={{ width: `${service.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
