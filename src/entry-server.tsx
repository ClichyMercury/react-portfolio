import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import CvPage from "./components/CvPage";
import ServicePage from "./components/ServicePage";
import SiteLayout from "./components/SiteLayout";
import { PAGES } from "./components/pages";
import { LocaleProvider, type Locale } from "./i18n";
import { ROUTES, PAGE_KEYS, type PageKey, type RouteKey } from "./i18n/routes";
import { pageMeta } from "./i18n/meta";
import { SERVICES, type ServiceKey } from "./content/services";

export { ROUTES, pageMeta, SERVICES };

const renderPage = (key: RouteKey) => {
  if (key === "cv") return <CvPage />;
  if ((PAGE_KEYS as RouteKey[]).includes(key)) {
    const Page = PAGES[key as PageKey];
    return (
      <SiteLayout>
        <Page />
      </SiteLayout>
    );
  }
  return <ServicePage service={key as ServiceKey} />;
};

export function render(key: RouteKey, locale: Locale) {
  return renderToString(
    <StaticRouter location={ROUTES[key][locale]}>
      <LocaleProvider locale={locale}>{renderPage(key)}</LocaleProvider>
    </StaticRouter>
  );
}
