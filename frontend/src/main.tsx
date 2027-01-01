import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";
import Layout from "./Layout/Layout.tsx";
import App from "./App.tsx";
import Login from "./Pages/Login.tsx";
import NewUser from "./Pages/NewUser.tsx";
import Expenses from "./Pages/AuthedPages/Expenses.tsx";
import ExpensesBreakdown from "./Pages/AuthedPages/ExpensesBreakdown.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<App />} />
          <Route path="/new-user" element={<NewUser />} />
          <Route path="/login" element={<Login />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/expense-breakdown" element={<ExpensesBreakdown />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
