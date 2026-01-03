import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import SearchBook from "./views/SearchBook.tsx";
import AddBook from "./views/AddBook.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: SearchBook,
  },
  {
    path: "/add-book",
    Component: AddBook,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router}>
    <StrictMode>
      <App />
    </StrictMode>
  </RouterProvider>
);
