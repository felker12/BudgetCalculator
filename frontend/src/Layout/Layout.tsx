import Header from "./LayoutComponents/Header";
import Footer from "./LayoutComponents/Footer";
import Body from "./LayoutComponents/Body";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-800">
      <Header />

      <Body />

      <Footer />
    </div>
  );
};

export default Layout;
