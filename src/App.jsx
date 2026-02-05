import { useState } from "react";
import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";

export default function App() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" && (
        <Login onForgot={() => setPage("forgot")} />
      )}

      {page === "forgot" && (
        <ForgotPassword onBack={() => setPage("login")} />
      )}
    </>
  );
}
