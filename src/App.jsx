import { lazy, Suspense, useContext } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { UserContext } from "./context/UserContext.jsx";
import Layout from "./layout/layout";
import Home from "./pages/Home";
import BrandLoader from "./components/BrandLoader";

const Notfound = lazy(() => import("./pages/404"));
const Discover = lazy(() => import("./pages/discover.jsx"));
const ProductDetailsPage = lazy(() => import("./pages/ProductDetailsPage"));
const Categories = lazy(() => import("./pages/categories.jsx"));
const Checkout = lazy(() => import("./pages/Checkout.jsx"));
const About=lazy(()=>import("./pages/about.jsx"));
const Contact=lazy(()=>import("./pages/contact.jsx"));
const Privacy=lazy(()=>import("./pages/privacypolicy.jsx"))
const Shipping=lazy(()=>import("./pages/shipping.jsx"))
const FAQ=lazy(()=>import("./pages/FAQ.jsx"))

const Login = lazy(() => import("./pages/auth/login"));
const Signup = lazy(() => import("./pages/auth/signup"));

const AdminLayout = lazy(() => import("./admin/adminlayout/adminlayout"));
const Dashboard = lazy(() => import("./admin/pages/dashbord"));

function App() {
  const { user } = useContext(UserContext);
  return (
    <Suspense fallback={<BrandLoader fullHeight />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Discover />} />
          <Route path="shop/:slug" element={<Categories />} />
          <Route path="product/:id" element={<ProductDetailsPage />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="about-us" element={<About />} />
          <Route path="contact-us" element={<Contact />} />
          <Route path="privacy-policy" element={<Privacy />} />
          <Route path="shipping-policy" element={<Shipping />} />
          <Route path="faqs" element={<FAQ />} />
          <Route path="*" element={<Notfound />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/admin"
          element={user ? <AdminLayout /> : <Navigate to="/" replace />}
        >
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
