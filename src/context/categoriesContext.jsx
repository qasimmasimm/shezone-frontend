
import { createContext, useState, useEffect, useMemo } from "react";

export const CategoryContext = createContext({
  category: [],
  setCategory: () => {},
});

export default function CategoryProvider({ children }) {
  const [category, setCategory] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await fetch(`${API_URL}/api/v1/category/all`);

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch categories");
        }
        setCategory(
          Array.isArray(data.categories) ? data.categories : []
        );

      } catch (error) {
        console.error("Category fetch error:", error);
        setCategory([]);
      }
    };

    fetchCategory();
  }, [API_URL]);

  const value = useMemo(
    () => ({ category, setCategory }),
    [category]
  );

  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  );
}
