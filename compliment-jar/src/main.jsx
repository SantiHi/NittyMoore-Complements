import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./tailwind.css"; // ✅ compiled CSS
import ComplimentJar from "./ComplimentJar.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ComplimentJar />
  </StrictMode>
);
