import React, { lazy, Suspense } from "react";
import Vista from "./vista/Vista";
const LegacyApp = lazy(() => import("./LegacyApp"));
export default function App() {
  return new URLSearchParams(window.location.search).has("classic") ||
    window.location.pathname !== "/" ? (
    <Suspense fallback={<p>Loading management workspace…</p>}>
      <LegacyApp />
    </Suspense>
  ) : (
    <Vista />
  );
}
