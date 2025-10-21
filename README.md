# Ecomm - Modern E-commerce Web Application

A modern, responsive e-commerce web application built with React, Tailwind CSS, and modern web technologies. This project serves as a comprehensive learning resource for building full-featured online shopping platforms.

## 🚀 Features

- **User Authentication**: Sign up/sign in functionality with form validation
- **Product Browsing**: Browse products with filtering, sorting, and search capabilities
- **Shopping Cart**: Add/remove items, update quantities, and manage cart state
- **Favorites/Wishlist**: Save favorite products for later
- **Checkout Process**: Complete checkout flow with form validation
- **Responsive Design**: Mobile-first design that works on all devices
- **Local Storage Persistence**: Cart and favorites persist across sessions
- **Modern UI/UX**: Clean, intuitive interface with smooth animations

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks and functional components
- **React Router DOM** - Client-side routing and navigation
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Lucide React** - Beautiful, customizable icons
- **Vite** - Fast build tool and development server
- **Context API** - State management for auth, cart, and favorites
- **Fake Store API** - External API for product data

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v16 or higher)
- npm or yarn package manager
- Basic knowledge of React and JavaScript
- Understanding of CSS and Tailwind CSS
- Git installed on your machine

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
ecommerce-app/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Footer.jsx          # Site footer
│   │   └── ProductCard.jsx     # Product display card
│   ├── contexts/
│   │   ├── AuthContext.jsx     # Authentication state
│   │   ├── CartContext.jsx     # Shopping cart state
│   │   └── FavoritesContext.jsx # Favorites state
│   ├── pages/
│   │   ├── Home.jsx            # Homepage
│   │   ├── Products.jsx        # Product listing
│   │   ├── Cart.jsx            # Shopping cart
│   │   ├── Login.jsx           # User login
│   │   ├── Register.jsx        # User registration
│   │   ├── Checkout.jsx        # Checkout process
│   │   ├── OrderSuccess.jsx    # Order confirmation
│   │   └── Favorites.jsx       # User favorites
│   ├── App.jsx                 # Main app component
│   ├── main.jsx               # App entry point
│   └── index.css              # Global styles
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎯 Key Features Explained

### 1. Authentication System
- Mock authentication with local storage
- Form validation and error handling
- Protected routes and user sessions
- User profile management

### 2. Product Management
- Fetch products from Fake Store API
- Product filtering by category and price
- Sorting by price, rating, and name
- Responsive product grid layout

### 3. Shopping Cart
- Add/remove products
- Update quantities
- Calculate totals with tax
- Persistent cart state
- Empty cart handling

### 4. Favorites System
- Toggle favorite products
- Persistent favorites list
- Dedicated favorites page
- Heart icon indicators

### 5. Checkout Process
- Multi-step checkout form
- Form validation
- Order summary
- Payment simulation
- Order confirmation

## 📚 Learning Objectives

This project helps you learn:

### React Fundamentals
- Functional components and hooks
- State management with useState and useEffect
- Context API for global state
- Component composition and reusability

### Routing and Navigation
- React Router DOM setup
- Route configuration
- Navigation between pages
- Protected routes

### State Management
- Context providers and consumers
- Local storage integration
- State persistence
- Complex state updates

### UI/UX Design
- Responsive design principles
- Tailwind CSS utility classes
- Component styling
- User interaction patterns

### API Integration
- Fetching data from external APIs
- Loading states and error handling
- Data transformation
- Async operations

## 🎨 Customization

### Styling
The project uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Component styles in individual files
- Global styles in `src/index.css`

### API Integration
Currently uses Fake Store API. To integrate with your own API:
1. Update API endpoints in components
2. Modify data structure handling
3. Add authentication headers if needed

### Features
You can extend the project by adding:
- Product reviews and ratings
- Advanced search functionality
- Payment gateway integration
- Admin dashboard
- Order history
- User profiles
- Wishlist sharing

## 🔧 Configuration

### Environment Variables
Create a `.env` file for configuration:
```env
VITE_API_BASE_URL=https://fakestoreapi.com
VITE_APP_NAME=Ecomm
```

### Tailwind Configuration
Customize Tailwind in `tailwind.config.js`:
```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#64748b'
      }
    },
  },
  plugins: [],
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure redirects for SPA routing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Fake Store API](https://fakestoreapi.com/) for product data
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide React](https://lucide.dev/) for icons
- [React](https://reactjs.org/) for the framework

## 📞 Support

If you have any questions or need help with the project:
- Create an issue on GitHub
- Check the documentation
- Review the code comments

---

**Happy Coding! 🎉**