import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { PageShell } from "./components/layout/PageShell";
import { useTheme } from "./hooks/useTheme";
import { Analytics } from "./pages/Analytics";
import { Dashboard } from "./pages/Dashboard";
import { OutputGuard } from "./pages/OutputGuard";
import { PromptScanner } from "./pages/PromptScanner";
import { Settings } from "./pages/Settings";

const ROUTE_TITLES = {
  "/": "Prompt Scanner",
  "/analytics": "Analytics",
  "/output-guard": "Output Guard",
  "/dashboard": "Dashboard",
  "/settings": "Settings",
};

function AppLayout() {
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const title = ROUTE_TITLES[pathname] || "Prompt Scanner";

  return (
    <PageShell title={title} isDark={isDark} onToggleTheme={toggleTheme}>
      <Routes>
        <Route path="/" element={<PromptScanner />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/output-guard" element={<OutputGuard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/settings"
          element={<Settings isDark={isDark} onToggleTheme={toggleTheme} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </PageShell>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
