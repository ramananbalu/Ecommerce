import { useState } from 'react';
import { Heart, ShoppingCart, Star, AlertCircle } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useToast } from '../contexts/ToastContext';
import { isInStock, getStockStatus, getStockStatusColor } from '../utils/stockUtils';

export default function ProductCard({ product }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  const isFavorite = favorites.some(fav => fav.id === product.id);
  const inStock = isInStock(product);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (inStock) {
      const success = addToCart(product);
      if (success) {
        showToast('Product added to cart!', 'success');
      } else {
        showToast('Cannot add more items. Stock limit reached.', 'error');
      }
    } else {
      showToast('This product is out of stock and cannot be added to cart.', 'error');
    }
  };

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    if (inStock) {
      toggleFavorite(product);
      if (isFavorite) {
        showToast('Removed from favorites', 'info');
      } else {
        showToast('Added to favorites!', 'success');
      }
    } else {
      showToast('Cannot add out-of-stock items to favorites.', 'error');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img
          src={product.image}
          alt={product.title}
          className={`w-full h-48 object-cover transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
            <div className="text-gray-400">Loading...</div>
          </div>
        )}
        <button
          onClick={handleToggleFavorite}
          disabled={!inStock}
          className={`absolute top-2 right-2 p-2 rounded-full transition-colors ${
            !inStock
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : isFavorite
              ? 'bg-red-500 text-white'
              : 'bg-white text-gray-600 hover:bg-red-50 hover:text-red-500'
          }`}
          title={!inStock ? 'Cannot add out-of-stock items to favorites' : ''}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        
        {!inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
              <AlertCircle className="h-4 w-4 mr-1" />
              Out of Stock
            </div>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.title}
        </h3>
        
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating?.rate || 0)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            ({product.rating?.count || 0})
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        {/* Stock Status */}
        <div className="mb-3">
          <span className={`text-sm font-medium ${getStockStatusColor(product)}`}>
            {getStockStatus(product)}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">
            ${product.price}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={!inStock}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
              inStock
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            title={!inStock ? 'Product is out of stock' : ''}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>{inStock ? 'Add to Cart' : 'Out of Stock'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}