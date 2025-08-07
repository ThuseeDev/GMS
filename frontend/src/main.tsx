import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";

import { LocalizationProvider } from "@mui/x-date-pickers";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";

import { theme } from "./theme/theme.ts";
import { msalInstance } from "./auth/authConfig.ts";
import { MsalProvider } from "@azure/msal-react";
import ErrorFallback from "./components/errorFallback/ErrorFallback.component.tsx";

import "./styles/globals.css";

const App = React.lazy(() => import("./App.tsx"));

const startApp = async () => {
  try {
    await msalInstance.initialize();

    const rootElement = document.getElementById("root");
    if (!rootElement) throw new Error("Root element not found");

    createRoot(rootElement).render(
      <StrictMode>
        <MsalProvider instance={msalInstance}>
          <BrowserRouter>
            <LocalizationProvider
              dateAdapter={AdapterMoment}
              adapterLocale="en-us"
            >
              <ThemeProvider theme={theme}>
                <CssBaseline />
                <ErrorBoundary
                  fallbackRender={ErrorFallback}
                  onReset={() => window.location.reload()}
                >
                  <React.Suspense>
                    <App />
                  </React.Suspense>
                </ErrorBoundary>
              </ThemeProvider>
            </LocalizationProvider>
          </BrowserRouter>
        </MsalProvider>
      </StrictMode>
    );
  } catch (err) {
    console.error("Failed to initialize MSAL:", err);
    alert("Something went wrong initializing authentication.");
  }
};

startApp();
