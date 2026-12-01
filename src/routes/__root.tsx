import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { I18nProvider } from "@/lib/i18n";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Gateworld · Descubre los lugares más increíbles del mundo" },
      {
        name: "description",
        content:
          "Gateworld: descubre destinos, ubícalos en el planeta y arma tu agenda. Precios y perfiles de esta demo son de referencia.",
      },
      { name: "theme-color", content: "#f5f5f7" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/brand/logo.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
    scripts: [
      {
        children: `(function(){try{var d=document.documentElement;var t=localStorage.getItem("gw-tema")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");d.dataset.tema=t;var l=localStorage.getItem("gw-lang");if(l==="en"||l==="es")d.lang=l;}catch(e){}})();`,
      },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <I18nProvider>
            <Outlet />
            <noscript>
              <style>{`.reveal{opacity:1;transform:none}`}</style>
            </noscript>
          </I18nProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
