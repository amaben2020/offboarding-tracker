import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { OffboardingTrackerPage } from "./pages/OffboardingTrackerPage";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <OffboardingTrackerPage />
  </StrictMode>,
);
