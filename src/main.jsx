import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import BookContex from "./context/BookContex.jsx";
import { Toast } from "@heroui/react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <BookContex>
        <Toast.Provider/>
        <App />
      </BookContex>
    </BrowserRouter>
  </StrictMode>,
);
