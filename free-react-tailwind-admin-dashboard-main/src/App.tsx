import { BrowserRouter as Router, Routes, Route } from "react-router";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import DashboardPage from './pages/Dashboard/DashboardPage'; 
import LoginPage from './pages/Dashboard/LoginPage';
import MatchDetailsPage from './pages/Dashboard/MatchDetailsPage';
import ProfilePage from './pages/Dashboard/ProfilePage';
import ExploreMatchesPage from './pages/Dashboard/ExploreMatchesPage';
export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Dashboard Layout */}
          <Route element={<AppLayout />}>
            <Route index path="/" element={<LoginPage />} />
            
            {/* Volleyball Hub Pages */}
            <Route path="/volley/login" element={<LoginPage />} />
            <Route path="/volley/dashboard" element={<DashboardPage />} />
            <Route path="/volley/match" element={<MatchDetailsPage />} />
            <Route path="/volley/profile" element={<ProfilePage />} />
            <Route path="/volley/explore-matches" element={<ExploreMatchesPage />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}
