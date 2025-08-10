import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Layout from "@/components/layout/layout";
import Dashboard from "@/pages/dashboard";
import Users from "@/pages/users";
import Bookings from "@/pages/bookings";
import Reviews from "@/pages/reviews";
import Revenue from "@/pages/revenue";
import Marketing from "@/pages/marketing";
import Reports from "@/pages/reports";
import AdminTools from "@/pages/admin-tools";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/users" component={Users} />
        <Route path="/bookings" component={Bookings} />
        <Route path="/reviews" component={Reviews} />
        <Route path="/revenue" component={Revenue} />
        <Route path="/marketing" component={Marketing} />
        <Route path="/reports" component={Reports} />
        <Route path="/admin-tools" component={AdminTools} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
