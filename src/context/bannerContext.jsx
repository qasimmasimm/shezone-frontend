import { createContext, useState, useEffect, useMemo } from "react";

export const BannerContext = createContext({
  banners: [],
  setBanners: () => {},
  loading: true,
});

export default function BannerProvider({ children }) {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setLoading(true);

        const response = await fetch(`${API_URL}/api/v1/banners/get`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch banners");
        }

        setBanners(data.banners || []);
      } catch (error) {
        console.error("Banner fetch error:", error);
        setBanners([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, [API_URL]);

  const value = useMemo(
    () => ({
      banners,
      setBanners,
      loading,
    }),
    [banners, loading]
  );

  return (
    <BannerContext.Provider value={value}>
      {children}
    </BannerContext.Provider>
  );
}
