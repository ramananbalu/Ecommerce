import { createContext, useContext, useState, useEffect } from 'react';
import { isInStock } from '../utils/stockUtils';

const FavoritesContext = createContext();

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    // Save favorites to localStorage whenever it changes
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (product) => {
    setFavorites(prevFavorites => {
      const existingFavorite = prevFavorites.find(fav => fav.id === product.id);
      
      if (existingFavorite) {
        // Remove from favorites (always allowed)
        return prevFavorites.filter(fav => fav.id !== product.id);
      } else {
        // Add to favorites only if in stock
        if (!isInStock(product)) {
          console.warn('Cannot add out-of-stock product to favorites:', product.title);
          return prevFavorites;
        }
        return [...prevFavorites, product];
      }
    });
  };

  const isFavorite = (productId) => {
    return favorites.some(fav => fav.id === productId);
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  const value = {
    favorites,
    toggleFavorite,
    isFavorite,
    clearFavorites
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}