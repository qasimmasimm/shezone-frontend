import { Outlet } from "react-router-dom";
import NavBar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Layout() {
  return (
    <>
      <NavBar />
      <main className="min-vh-100">
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
}
