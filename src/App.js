import React from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import EditorPage from "./components/EditorPage";
import PreviewPage from "./components/PreviewPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Header from "./components/common/Header";

const Layout = ({ children }) => {
  const location = useLocation();
  const hideHeader = location.pathname === "/login" || location.pathname === "/register";
  return (
    <>
      {!hideHeader && <Header />}
      {children}
    </>
  );
};

export default function App() {
  const accessToken = useSelector((state) => state.auth.accessToken);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/login"
            element={!accessToken ? <LoginPage /> : <Navigate to="/" replace />}
          />
          <Route
            path="/register"
            element={!accessToken ? <RegisterPage /> : <Navigate to="/" replace />}
          />
          <Route
            path="/"
            element={accessToken ? <EditorPage /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/preview/:pageId"
            element={accessToken ? <PreviewPage /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}