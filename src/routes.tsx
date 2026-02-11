import { createBrowserRouter } from "react-router";
import RootPage from "./pages/root.tsx";
import FormPage from "./pages/form.tsx";
import TablePage from "./pages/table.tsx";
import { loadHistory } from "./loaders/history.ts";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootPage />,
  },
  {
    path: "/form",
    element: <FormPage />,
  },
  {
    path: "/table",
    element: <TablePage />,
    loader: loadHistory,
  },
]);

export default router;
