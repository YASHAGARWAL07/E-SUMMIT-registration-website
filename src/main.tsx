import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AccessPage from "../app/access/page";
import Home from "../app/page";
import ZonePage from "../app/zones/[slug]/page";
import "../app/globals.css";

function Router() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/access") return <AccessPage />;
  if (path.startsWith("/zones/")) {
    const slug = decodeURIComponent(path.slice("/zones/".length));
    return <ZonePage slug={slug} />;
  }

  return <Home />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode><Router /></StrictMode>,
);
