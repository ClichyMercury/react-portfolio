import { useState, useCallback, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen";
import CvPage from "./components/CvPage";
import ServicePage from "./components/ServicePage";
import SiteLayout from "./components/SiteLayout";
import { PAGES } from "./components/pages";
import { AnimatePresence } from "framer-motion";
import { LocaleProvider } from "@/i18n";
import { ROUTES, SERVICE_KEYS, PAGE_KEYS, localeFromPath, routeKeyFromPath, type PageKey } from "@/i18n/routes";
import { pageMeta } from "@/i18n/meta";
import type { ServiceKey } from "@/content/services";

const BOOT_KEY = "gs-booted";

const alreadyBooted = () => {
  try {
    return sessionStorage.getItem(BOOT_KEY) === "1";
  } catch {
    return true;
  }
};

function Site({ page }: { page: PageKey }) {
  const [loading, setLoading] = useState(() => !alreadyBooted());

  useEffect(() => {
    if (!loading) document.getElementById("loading-screen")?.remove();
  }, [loading]);

  const handleLoadingComplete = useCallback(() => {
    try {
      sessionStorage.setItem(BOOT_KEY, "1");
    } catch {
      void 0;
    }
    setLoading(false);
  }, []);

  const Page = PAGES[page];

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>
      {!loading && (
        <SiteLayout>
          <Page />
        </SiteLayout>
      )}
    </>
  );
}

function App() {
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);

  useEffect(() => {
    const key = routeKeyFromPath(pathname);
    if (key) document.title = pageMeta(key, locale).title;
  }, [pathname, locale]);

  return (
    <LocaleProvider locale={locale}>
      <Routes>
        <Route path={ROUTES.cv.fr} element={<CvPage />} />
        <Route path={ROUTES.cv.en} element={<CvPage />} />
        {SERVICE_KEYS.flatMap((k) =>
          (["fr", "en"] as const).map((l) => (
            <Route key={`${k}-${l}`} path={ROUTES[k][l]} element={<ServicePage service={k as ServiceKey} />} />
          ))
        )}
        {PAGE_KEYS.flatMap((k) =>
          (["fr", "en"] as const).map((l) => (
            <Route key={`${k}-${l}`} path={ROUTES[k][l]} element={<Site page={k} />} />
          ))
        )}
        <Route path="*" element={<Site page="home" />} />
      </Routes>
    </LocaleProvider>
  );
}

export default App;
