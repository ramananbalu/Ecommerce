// Mock stock data for products
// In a real application, this would come from your backend API
const mockStockData = {
  1: 15,   // Fjallraven - Foldsack No. 1 Backpack
  2: 0,    // Mens Casual Premium Slim Fit T-Shirts - OUT OF STOCK
  3: 8,    // Mens Cotton Jacket
  4: 12,   // Mens Casual Slim Fit
  5: 0,    // John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet - OUT OF STOCK
  6: 25,   // Solid Gold Petite Micropave
  7: 18,   // White Gold Plated Princess
  8: 3,    // Pierced Owl Rose Gold Plated Stainless Steel Double
  9: 0,    // WD 2TB Elements Portable External Hard Drive - OUT OF STOCK
  10: 22,  // SanDisk SSD PLUS 1TB Internal SSD
  11: 7,   // Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III
  12: 14,  // WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive
  13: 0,   // Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin - OUT OF STOCK
  14: 9,   // Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor
  15: 16,  // BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats
  16: 0,   // Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket - OUT OF STOCK
  17: 11,  // Rain Jacket Women Windbreaker Striped Climbing Raincoats
  18: 20,  // MBJ Women's Solid Short Sleeve Boat Neck V
  19: 5,   // Opna Women's Short Sleeve Moisture
  20: 13   // DANVOUY Womens T Shirt Casual Cotton Short
};

// Add stock information to products
export const addStockToProducts = (products) => {
  return products.map(product => ({
    ...product,
    stock: mockStockData[product.id] || Math.floor(Math.random() * 20) + 1 // Random stock for unknown products
  }));
};

// Add stock to a single product
export const addStockToProduct = (product) => {
  return {
    ...product,
    stock: mockStockData[product.id] || Math.floor(Math.random() * 20) + 1
  };
};

// Check if product is in stock
export const isInStock = (product) => {
  return product.stock > 0;
};

// Get stock status text
export const getStockStatus = (product) => {
  if (product.stock === 0) {
    return 'Out of Stock';
  } else if (product.stock <= 5) {
    return `Only ${product.stock} left`;
  } else if (product.stock <= 10) {
    return `${product.stock} in stock`;
  } else {
    return 'In Stock';
  }
};

// Get stock status color
export const getStockStatusColor = (product) => {
  if (product.stock === 0) {
    return 'text-red-600';
  } else if (product.stock <= 5) {
    return 'text-orange-600';
  } else {
    return 'text-green-600';
  }
};