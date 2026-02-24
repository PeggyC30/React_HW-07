import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { RouterProvider } from "react-router-dom";
import { router } from "./router.jsx";
import { store } from "./store/store.js";
import { Provider } from "react-redux";
import MessageToast from "./components/MessageToast.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <MessageToast />
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
