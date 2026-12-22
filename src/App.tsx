import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { AuthGuard } from "./features/auth/components/AuthGuard";
import { DashboardPage } from "./features/auth/pages/DashboardPage";
import { SignInPage } from "./features/auth/pages/SignInPage";
import { SignUpPage } from "./features/auth/pages/SignUpPage";
import { FeaturesPage } from "./pages/FeaturesPage";
import { TechnologyPage } from "./pages/TechnologyPage";
import { DocsPage } from "./pages/DocsPage";
import { useTheme } from "./theme";

function LandingPage() {
  const { palette } = useTheme();

  return (
    <>
      <span className="sr-only" aria-live="polite">
        Active accent: {palette.primary}
      </span>
      {/* Landing-page content */}
    </>
  );
}

function AppLayout() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function App() {
  const { theme } = useTheme();

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-canvas text-ink-primary font-sans flex flex-col transition-colors duration-200"
    >
      <Routes>
        <Route path="signin" element={<SignInPage />} />
        <Route path="signup" element={<SignUpPage />} />
        <Route path="auth" element={<Navigate to="/signin" replace />} />
        <Route element={<AppLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="features" element={<FeaturesPage />} />
          <Route path="technology" element={<TechnologyPage />} />
          <Route path="docs" element={<DocsPage />} />
          <Route element={<AuthGuard />}>
            <Route path="dashboard" element={<DashboardPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
