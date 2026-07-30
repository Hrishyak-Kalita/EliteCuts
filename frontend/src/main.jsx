import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "./index.css";
import ErrorBoundary from "./components/common/ErrorBoundary";
import AppProviders from "./providers/AppProviders";

ReactDOM.createRoot(
  document.getElementById("root"),
).render(
  <React.StrictMode>
    <ErrorBoundary>
        <AppProviders>
            <App />
        </AppProviders>
    </ErrorBoundary>
</React.StrictMode>
);