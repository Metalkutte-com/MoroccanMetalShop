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
          subcategory: product.subcategory || product.category || "",
          image_1: product.image_1 || "",
          availableSizes: sizeList,
          size: chosenSize,
          quantity
        }
      ];
    });
  };

  const toggleItem = (product) => {
    const exists = items.some((i) => i.id === product.id);
    if (exists) {
      setItems((prev) => prev.filter((i) => i.id !== product.id));
    } else {
      addItem(product);
    }
  };

  const addAnotherSize = (item) => {
    const unused = (item.availableSizes || []).find(
      (sz) => !items.some((x) => x.id === item.id && x.size === sz)
    );
    const nextSize = unused || item.size || "";
    const uniqueKey = `${item.id}_${nextSize}_${Date.now()}`;
    setItems((prev) => [
      ...prev,
      { ...item, key: uniqueKey, size: nextSize, quantity: 1 }
    ]);
  };

  const updateItem = (key, updates) => {
    setItems((prev) => {
      const current = prev.find((i) => i.key === key);
      if (!current) return prev;
      const nextSize = updates.size !== undefined ? updates.size : current.size;
      const nextQty = updates.quantity !== undefined ? updates.quantity : current.quantity;
      const mergedKey = `${current.id}_${nextSize}`;

      const duplicate = prev.find((i) => i.key !== key && i.id === current.id && i.size === nextSize);
      if (duplicate) {
        return prev
          .filter((i) => i.key !== key)
          .map((i) =>
            i.key === duplicate.key ? { ...i, quantity: i.quantity + nextQty } : i
          );
      }

      return prev.map((i) =>
        i.key === key ? { ...i, ...updates, key: mergedKey, size: nextSize, quantity: nextQty } : i
      );
    });
  };

  const removeItem = (key) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const buildOrderMessage = (list = items) => {
    if (!list || list.length === 0) return "";
    const lines = list
      .map((item) => {
        const subPart = item.subcategory ? ` [${item.subcategory}]` : "";
        const sizePart = item.size ? ` - Size: ${item.size}` : "";
        const idPart = item.product_code ? ` (${item.product_code})` : "";
        return `• ${item.quantity}x ${item.artist} - ${item.title}${subPart}${sizePart}${idPart}`;
      })
      .join("\n");
    return `Hi Moroccan Metal Shop, I'm interested in:\n${lines}`;
  };

  return (
    <WishlistContext.Provider
      value={{
        items,
        drawerOpen,
        setDrawerOpen,
        addItem,
        toggleItem,
        addAnotherSize,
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
