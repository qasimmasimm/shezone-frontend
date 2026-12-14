import App from "./App.jsx";
import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router-dom";
import UserProvider from "./context/UserContext.jsx";
import CategoryProvider from "./context/categoriesContext.jsx";
import BannerProvider from "./context/bannerContext.jsx";
import ProductsProvider from "./context/ProductContext.jsx";
import AnnouncementProvider from "./context/announcemnetbar.context.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <CategoryProvider>
          <BannerProvider>
            <ProductsProvider>
              <AnnouncementProvider>
                <App />
              </AnnouncementProvider>
            </ProductsProvider>
          </BannerProvider>
        </CategoryProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode>,
);
