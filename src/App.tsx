import { useEffect, useLayoutEffect } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router";
import { AuthProvider, useAuth } from "./lib/auth";
import { SettingsProvider } from "./lib/settings";
import { YouTubeProvider } from "./lib/youtube-context";
import { UploadsProvider } from "./lib/uploads";
import { AutopilotProvider } from "./lib/autopilot-context";
import { Spinner, ToastProvider } from "./components/ui";
import { firebaseConfigured } from "./config";
import { useSeo } from "./lib/seo";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CutPage from "./pages/Cut";
import MakerPage from "./pages/Maker";
import ReadyPage from "./pages/Ready";
import UploadPage from "./pages/Upload";
import Queue from "./pages/Queue";
import Schedule from "./pages/Schedule";
import Settings from "./pages/Settings";
import Guide from "./pages/Guide";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Community from "./pages/Community";
import Admin from "./pages/Admin";
import Channels from "./pages/Channels";
import UsePage, { USE_PAGES } from "./pages/UsePage";

/** "/" on the custom domain, "/youtube-for-all" on <user>.github.io (set in index.html). */
const BASENAME = ((window as { __BASE__?: string }).__BASE__ ?? "/").replace(/\/$/, "") || "/";

function FullScreenSpinner() {
  return (
    <div className="grid min-h-dvh place-items-center">
      <Spinner className="size-7" />
    </div>
  );
}

function RequireAuth() {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (loading) return <FullScreenSpinner />;
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return (
    <SettingsProvider>
      <YouTubeProvider>
        <AutopilotProvider>
          <UploadsProvider>
            <Outlet />
          </UploadsProvider>
        </AutopilotProvider>
      </YouTubeProvider>
    </SettingsProvider>
  );
}

function NotConfigured() {
  return (
    <div className="grid min-h-dvh place-items-center p-6 text-center">
      <div className="max-w-md">
        <h1 className="text-xl font-bold">Firebase is not configured</h1>
        <p className="mt-2 text-muted">
          Set the <code>VITE_FIREBASE_*</code> values in <code>.env.local</code> (or the GitHub Actions
          secrets) and rebuild.
        </p>
      </div>
    </div>
  );
}

function Seo() {
  useSeo();
  return null;
}

function RouteScrollReset() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);
  useLayoutEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const raf = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }));
      return () => cancelAnimationFrame(raf);
    }
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    html.scrollTop = 0;
    document.body.scrollTop = 0;
    const raf = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      html.style.scrollBehavior = prev;
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  if (!firebaseConfigured) return <NotConfigured />;
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter basename={BASENAME}>
          <RouteScrollReset />
          <Seo />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/community" element={<Community />} />
            <Route path="/channels" element={<Channels />} />
            {USE_PAGES.map((p) => (
              <Route key={p.path} path={p.path} element={<UsePage path={p.path} />} />
            ))}
            <Route element={<RequireAuth />}>
              <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/cut" element={<CutPage />} />
                <Route path="/maker" element={<MakerPage />} />
                <Route path="/ready" element={<ReadyPage />} />
                <Route path="/upload/video" element={<UploadPage key="video" kind="video" />} />
                <Route path="/upload/short" element={<UploadPage key="short" kind="short" />} />
                <Route path="/queue" element={<Queue />} />
                <Route path="/schedule" element={<Schedule />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/guide" element={<Guide />} />
                <Route path="/admin" element={<Admin />} />
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
