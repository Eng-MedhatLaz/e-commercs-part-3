// ✅ FavoriteContext.js

import  { createContext, useState } from "react";

// بنعمل السياق (Context)
export const FavoriteContext = createContext();

// بنعمل Provider علشان نغلف بيه التطبيق
export const FavoriteProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  // إضافة منتج للمفضلة
  const addToFavorites = (product) => {
    const exists = favorites.find((item) => item.id === product.id);
    if (!exists) {
      setFavorites([...favorites, product]);
    }
  };

  // إزالة منتج من المفضلة
  const removeFromFavorites = (id) => {
    setFavorites(favorites.filter((item) => item.id !== id));
  };

  return (
    <FavoriteContext.Provider
      value={{ favorites, addToFavorites, removeFromFavorites }}
    >
      {children}
    </FavoriteContext.Provider>
  );
};
