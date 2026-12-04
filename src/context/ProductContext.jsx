import {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

export const ProductsContext = createContext();

export default function ProductsProvider({ children }) {
  const API_URL = import.meta.env.VITE_API_URL;

  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentFilters, setCurrentFilters] = useState({});

  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("shoppingCart");
      const parsedCart = savedCart ? JSON.parse(savedCart) : [];

      return Array.isArray(parsedCart) ? parsedCart : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("shoppingCart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.removeItem("checkoutItems");
  }, []);
  const fetchProducts = useCallback(
    async (pageNum = 1, limit = 12, reset = true, filters = {}) => {
      try {
        reset ? setLoading(true) : setLoadingMore(true);

        if (reset) setCurrentFilters(filters);

        const params = new URLSearchParams({
          page: String(pageNum),
          limit: String(limit),
        });

        if (filters.category) {
          params.set("Category", filters.category);
        }

        if (filters.search) {
          params.set("search", filters.search);
        }

        const response = await fetch(
          `${API_URL}/api/v1/product/get?${params}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch products");
        }

        const newProducts = data.products || [];

        setProducts((previous) => {
          if (reset || pageNum === 1) return newProducts;

          const existingIds = new Set(
            previous.map((item) => String(item._id || item.id))
          );

          return [
            ...previous,
            ...newProducts.filter(
              (item) => !existingIds.has(String(item._id || item.id))
            ),
          ];
        });

        setTotalProducts(data.total || 0);
        setPage(pageNum);
        setTotalPages(data.totalPages || 1);
        setHasMore(Boolean(data.hasMore));
      } catch (error) {
        console.error("Products error:", error);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [API_URL]
  );

  const fetchMoreProducts = useCallback(() => {
    if (!loading && !loadingMore && hasMore) {
      return fetchProducts(page + 1, 12, false, currentFilters);
    }
  }, [loading, loadingMore, hasMore, page, currentFilters, fetchProducts]);

  const refreshProducts = useCallback(() => {
    return fetchProducts(1, 12, true, currentFilters);
  }, [fetchProducts, currentFilters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const addToCart = useCallback((product, quantity = 1, size = null) => {
    if (!product) return;

    const productId = product._id || product.id;
    if (!productId) return;

    const images = product._images ?? product.images ?? [];
    const firstImage = Array.isArray(images) ? images[0] : null;

    const newItem = {
      productId: String(productId),
      name: product._name ?? product.name ?? "Product",
      description: product._description ?? product.description ?? "",
      image:
        typeof firstImage === "string"
          ? firstImage
          : firstImage?.url || firstImage?.path || null,
      price: Number(product._price ?? product.price ?? 0),
      discountPercentage: Number(
        product._discountPercentage ?? product.discountPercentage ?? 0
      ),
      size: size || product._size || product.size || "One Size",
      quantity: Math.max(1, Number(quantity) || 1),
    };

    setCartItems((previous) => {
      const existing = previous.find(
        (item) =>
          item.productId === newItem.productId &&
          String(item.size) === String(newItem.size)
      );

      if (existing) {
        return previous.map((item) =>
          item.productId === newItem.productId &&
          String(item.size) === String(newItem.size)
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }

      return [...previous, newItem];
    });

    setIsCartOpen(true);
  }, []);

  const updateCartQuantity = useCallback((productId, size, quantity) => {
    setCartItems((previous) =>
      previous.map((item) =>
        item.productId === productId && String(item.size) === String(size)
          ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
          : item
      )
    );
  }, []);

  const removeFromCart = useCallback((productId, size) => {
    setCartItems((previous) =>
      previous.filter(
        (item) =>
          !(item.productId === productId && String(item.size) === String(size))
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
    [cartItems]
  );

  const cartDiscount = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total +
          (item.price * item.discountPercentage * item.quantity) / 100,
        0
      ),
    [cartItems]
  );

  const cartTotal = cartSubtotal - cartDiscount;

  const contextValue = {
    API_URL,
    products,
    setProducts,
    totalProducts,
    page,
    totalPages,
    hasMore,
    loading,
    loadingMore,
    fetchProducts,
    fetchMoreProducts,
    refreshProducts,

    cartItems,
    cartCount,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,

    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
  };

  return (
    <ProductsContext.Provider value={contextValue}>
      {children}
    </ProductsContext.Provider>
  );
}
