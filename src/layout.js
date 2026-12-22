// src/layout.jsx
import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import RedirectHandler from "./RedirectHandler";

export default function Layout() {
  const { pathname } = useLocation();
  const previousPathname = useRef(pathname);

  // After an in-app page change, move focus to the new page's content so keyboard
  // and screen reader users don't stay where the old page's link used to be.
  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <RedirectHandler />
      <Outlet />
      <ScrollRestoration />
    </>
  );
}
