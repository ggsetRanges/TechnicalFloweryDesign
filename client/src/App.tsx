import { Switch, Route, useLocation, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useFastingStore } from "@/store/fastingStore";
import { Home as HomeIcon, Calendar, BarChart3, BookOpen, User } from "lucide-react";

import Onboarding from "@/pages/Onboarding";
import Home from "@/pages/Home";
import Plans from "@/pages/Plans";
import Insights from "@/pages/Insights";
import Learn from "@/pages/Learn";
import Profile from "@/pages/Profile";

const tabs = [
  { path: "/", icon: HomeIcon, label: "Home" },
  { path: "/plans", icon: Calendar, label: "Plans" },
  { path: "/insights", icon: BarChart3, label: "Insights" },
  { path: "/learn", icon: BookOpen, label: "Learn" },
  { path: "/profile", icon: User, label: "Profile" },
];

function BottomNav() {
  const [location] = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-[#0A0E1A]/95 backdrop-blur-lg border-t border-[#1C2237] z-40"
      data-testid="bottom-nav"
    >
      <div className="flex items-center justify-around max-w-md mx-auto h-16 px-2">
        {tabs.map((tab) => {
          const isActive = location === tab.path;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.path}
              href={tab.path}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all no-underline ${
                isActive ? "text-[#00E5A0]" : "text-[#4A5073]"
              }`}
              data-testid={`nav-${tab.label.toLowerCase()}`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/plans" component={Plans} />
      <Route path="/insights" component={Insights} />
      <Route path="/learn" component={Learn} />
      <Route path="/profile" component={Profile} />
      <Route>
        <div className="min-h-screen bg-[#0A0E1A] text-white flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Page Not Found</h1>
            <Link href="/" className="text-[#00E5A0]">Go Home</Link>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

function AppContent() {
  const { profile } = useFastingStore();

  if (!profile.onboardingCompleted) {
    return <Onboarding />;
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#0A0E1A]">
      <Router />
      <BottomNav />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AppContent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
