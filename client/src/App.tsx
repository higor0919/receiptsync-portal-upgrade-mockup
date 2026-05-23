import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import PortalLayout from "./components/PortalLayout";
import DashboardPage from "./pages/DashboardPage";
import ReceiptsPage from "./pages/ReceiptsPage";
import InsightsPage from "./pages/InsightsPage";
import BudgetPage from "./pages/BudgetPage";
import SettingsPage from "./pages/SettingsPage";
import OnboardingPage from "./pages/OnboardingPage";
import LandingOverview from "./pages/LandingOverview";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingOverview} />
      <Route path="/onboarding" component={OnboardingPage} />
      <Route path="/dashboard">
        {() => <PortalLayout activePage="dashboard"><DashboardPage /></PortalLayout>}
      </Route>
      <Route path="/receipts">
        {() => <PortalLayout activePage="receipts"><ReceiptsPage /></PortalLayout>}
      </Route>
      <Route path="/insights">
        {() => <PortalLayout activePage="insights"><InsightsPage /></PortalLayout>}
      </Route>
      <Route path="/budget">
        {() => <PortalLayout activePage="budget"><BudgetPage /></PortalLayout>}
      </Route>
      <Route path="/settings">
        {() => <PortalLayout activePage="settings"><SettingsPage /></PortalLayout>}
      </Route>
      <Route>
        {() => <PortalLayout activePage="dashboard"><DashboardPage /></PortalLayout>}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
