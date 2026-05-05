import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from "react";
import { useDebounce } from "@/hooks/useDebounce";

const ItemsContext = createContext(null);
const API_URL = "http://localhost:3001/api";

export function ItemsProvider({ children }) {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/items`);
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error("Failed to fetch items:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchClaims = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/claims`);
      const data = await response.json();
      setClaims(data);
    } catch (error) {
      console.error("Failed to fetch claims:", error);
    }
  }, []);

  useEffect(() => {
    fetchItems();
    fetchClaims();
  }, [fetchItems, fetchClaims]);

  const debouncedSearch = useDebounce(searchQuery, 300);

  const filteredItems = useMemo(() => {
    let result = [...items];

    if (activeCategory !== "All") {
      result = result.filter((item) => item.category === activeCategory);
    }

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }

    if (statusFilter) {
      result = result.filter((item) => item.status === statusFilter);
    }

    result.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [items, activeCategory, debouncedSearch, statusFilter, sortOrder]);

  const addItem = useCallback(async (newItem) => {
    try {
      const response = await fetch(`${API_URL}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem),
      });
      const addedItem = await response.json();
      setItems((prev) => [addedItem, ...prev]);
      return addedItem;
    } catch (error) {
      console.error("Failed to add item:", error);
    }
  }, []);

  const updateItemStatus = useCallback((itemId, newStatus) => {
    // This would typically be an API call
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, status: newStatus } : item))
    );
  }, []);

  const submitClaim = useCallback(
    async (itemId, userId, verificationDetails) => {
      try {
        const response = await fetch(`${API_URL}/claims`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemId, userId, verificationDetails }),
        });
        const claim = await response.json();
        setClaims((prev) => [...prev, claim]);
        // Refresh items to show updated status
        fetchItems();
        return claim;
      } catch (error) {
        console.error("Failed to submit claim:", error);
      }
    },
    [fetchItems]
  );

  const resetFilters = useCallback(() => {
    setActiveCategory("All");
    setSearchQuery("");
    setStatusFilter("");
    setSortOrder("newest");
  }, []);

  const value = {
    items,
    filteredItems,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    sortOrder,
    setSortOrder,
    claims,
    addItem,
    updateItemStatus,
    submitClaim,
    resetFilters,
    loading,
  };

  return <ItemsContext.Provider value={value}>{children}</ItemsContext.Provider>;
}

export function useItems() {
  const context = useContext(ItemsContext);
  if (!context) throw new Error("useItems must be used within ItemsProvider");
  return context;
}
