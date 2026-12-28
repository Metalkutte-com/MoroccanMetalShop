"use client";
import { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mms_wishlist");
      if (saved) setItems(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("mms_wishlist", JSON.stringify(items));
    } catch {}
  }, [items]);

  const addItem = (product, size = "", quantity = 1) => {
    const sizeList = product.sizes
      ? String(product.sizes).split(",").map((s) => s.trim()).filter(Boolean)
      : [];
    const chosenSize = size || sizeList[0] || "";
    const key = `${product.id}_${chosenSize}`;

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          product_code: product.product_code || "",
          artist: product.artist || "",
          title: product.title || "",
          image_1: product.image_1 || "",
          availableSizes: sizeList,
          size: chosenSize,
          quantity
        }
      ];
    });
  };

  const updateItem = (key, updates) => {
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, ...updates } : i))
    );
  };

  const removeItem = (key) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const formatSingleLine = (item) => {
    const sizePart = item.size ? ` - Size: ${item.size}` : "";
    const idPart = item.product_code ? ` (${item.product_code})` : "";
    return `${item.quantity}x ${item.artist} - ${item.title}${sizePart}${idPart}`;
  };

  const buildOrderMessage = (list = items) => {
    if (!list || list.length === 0) return "";
    const lines = list.map(formatSingleLine).join("\n");
    return `Hi Moroccan Metal Shop, I'm interested in:\n${lines}`;
  };

  return (
    <WishlistContext.Provider
      value={{
        items,
        drawerOpen,
        setDrawerOpen,
        addItem,
        updateItem,
        removeItem,
        buildOrderMessage
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
