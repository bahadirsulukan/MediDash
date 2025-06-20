import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { DocumentsProvider } from "./context/DocumentsContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <DocumentsProvider>
      <App />
    </DocumentsProvider>
  </React.StrictMode>
);
