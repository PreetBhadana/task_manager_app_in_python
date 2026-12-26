import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Find the empty <div id="root"> in index.html and let React fill it.
createRoot(document.getElementById("root")).render(<App />);
