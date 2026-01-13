import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { DocumentsProvider } from "./context/DocumentsProvider";
import { DarkModeProvider } from "./context/DarkModeProvider";
import "./index.css";
import dayjs from 'dayjs';
import 'dayjs/locale/de';
dayjs.locale("de");
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <DarkModeProvider>
      <DocumentsProvider>
        <App />
      </DocumentsProvider>
    </DarkModeProvider>
  </React.StrictMode>
);
