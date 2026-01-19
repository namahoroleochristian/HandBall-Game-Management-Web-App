import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import AnalyticsDashboard from './pages/analytics-dashboard';
import LiveDataEntryPanel from './pages/live-data-entry-panel';
import LoginAuthentication from './pages/login-authentication';
import LiveMatchDashboard from './pages/live-match-dashboard';
import TeamSquadManagement from './pages/team-squad-management';
import TournamentDashboard from './pages/tournament-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LoginAuthentication />} />
        <Route path="/analytics-dashboard" element={<AnalyticsDashboard />} />
        <Route path="/live-data-entry-panel" element={<LiveDataEntryPanel />} />
        <Route path="/login-authentication" element={<LoginAuthentication />} />
        <Route path="/live-match-dashboard" element={<LiveMatchDashboard />} />
        <Route path="/team-squad-management" element={<TeamSquadManagement />} />
        <Route path="/tournament-dashboard" element={<TournamentDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
