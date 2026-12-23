import Header from "./LayoutComponents/Header";
import Footer from "./LayoutComponents/Footer";
import Body from "./LayoutComponents/Body";
import { useState } from "react";

const Layout = () => {
  const [authStatus, setAuthStatus] = useState(
    () => localStorage.getItem("id") !== null,
  );

  return (
    <div className="flex flex-col min-h-screen bg-slate-800">
      <Header authStatus={authStatus} />

      <Body authStatus={authStatus} setAuthStatus={setAuthStatus} />

      <Footer />
    </div>
  );
};

export default Layout;
