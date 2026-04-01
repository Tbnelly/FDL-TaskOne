import { useState } from "react";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

export default function App() {
  
  const [page, setPage] = useState("signin");

  return (
    <div style={{
      width: "100%",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px 16px",
    }}>
      {page === "signin" ? (    
        <SignIn onSwitch={() => setPage("signup")} />
      ) : (
        <SignUp onSwitch={() => setPage("signin")} />
      )}
    </div>
  );
}