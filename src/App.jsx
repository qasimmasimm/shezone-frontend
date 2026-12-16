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
const About = lazy(() => import("./pages/about.jsx"));
const Contact = lazy(() => import("./pages/contact.jsx"));
const Privacy = lazy(() => import("./pages/privacypolicy.jsx"));
const Shipping = lazy(() => import("./pages/shipping.jsx"));
const FAQ = lazy(() => import("./pages/FAQ.jsx"));

const Login = lazy(() => import("./pages/auth/login"));
const Signup = lazy(() => import("./pages/auth/signup"));

const AdminLayout = lazy(() => import("./layout/adminlayout.jsx"));
const Dashboard = lazy(() => import("./admin/pages/dashbord"));
const AddProducts=lazy(()=>import("./admin/pages/addproducts.jsx"));
const ManageProducts=lazy(()=>import("./admin/pages/manageproducts.jsx"));
const AdminBanner=lazy(()=>import("./admin/pages/adminBanner.jsx"));
const AdminAnnouncement=lazy(()=>import("./admin/pages/adminannouncements.jsx"));

function App() {
  const { user,loading } = useContext(UserContext);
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
          element={
            loading ? (
              <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-dark" />
              </div>
            ) : user ? (
              <AdminLayout />
            ) : (
              <Navigate to="/" replace />
            )
          }
        >
          <Route index element={<Dashboard user={user} />} />
          <Route path="/admin/add-products" element={<AddProducts />} />
          <Route path="/admin/products-settings" element={<ManageProducts />} />
          <Route path="/admin/banners" element={<AdminBanner />} />
          <Route path="/admin/announcement" element={<AdminAnnouncement />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
