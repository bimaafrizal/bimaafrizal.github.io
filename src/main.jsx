import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Width of the vertical scrollbar, so full-bleed rows (.bleed) stop at the visible edge.
const setScrollbar = () =>
  document.documentElement.style.setProperty("--scrollbar", `${window.innerWidth - document.documentElement.clientWidth}px`);
setScrollbar();
new ResizeObserver(setScrollbar).observe(document.documentElement);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
