import App from "@/App.tsx";
import { QueryProvider } from "@/contextproviders/QueryProvider";
import { ThemeProvider } from "@/contextproviders/ThemeProvider";
import "@/styling/global.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { AuthContextProvider } from "./contextproviders/AuthContextProvider";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <StrictMode>
      <QueryProvider>
        <AuthContextProvider>
          <HelmetProvider>
            <App />
          </HelmetProvider>
        </AuthContextProvider>
      </QueryProvider>
    </StrictMode>
  </ThemeProvider>,
);
