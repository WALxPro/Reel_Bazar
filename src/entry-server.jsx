import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import MetadataContext from "./context/MetadataContext";

export function render(location) {
  const metadata = { current: null };
  const html = renderToString(
    <MetadataContext.Provider value={metadata}>
      <StaticRouter location={location}>
        <App />
      </StaticRouter>
    </MetadataContext.Provider>
  );

  return { html, metadata: metadata.current };
}
