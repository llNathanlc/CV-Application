import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app";
import { CvProvider } from "./components/state/stateManager";

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(
  <React.StrictMode>
    <CvProvider>
      <App />
    </CvProvider>
  </React.StrictMode>,
);
