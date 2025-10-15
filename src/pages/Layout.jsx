import { Outlet } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import FooterTop from "../components/FooterTop";
// import { Toolbar } from "@mui/material";

export default function Layout() {
  return (
    <>
      <Nav />
      {/* <Toolbar /> */}
      <Outlet />
      <FooterTop />
      <Footer />
    </>
  );
}
