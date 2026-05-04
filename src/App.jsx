import React, { useState } from 'react';
import ProductList from './components/ProductList';
import DarkModeToggle from './components/DarkModeToggle';
import Cart from './components/Cart';

function App() {
  // 🌙 Dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // 🛒 Cart state
  const [cart, setCart] = useState([]);

  // 📂 Category state
  const [category, setCategory] = useState('all');

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  // ✅ Add to cart with quantity logic
  const addToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.id === item.id);

      if (existing) {
        return prevCart.map((i) =>
          i.id === item.id
            ? { ...i, quantity: (i.quantity || 1) + 1 }
            : i
        );
      }

      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  // Handle category change
  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  return (
    <div className={darkMode ? "dark" : "light"}>
      <h1>🛒 Grocery Store</h1>

      <p>
        Welcome! Shop what you need and add items to your cart.
      </p>

      {/* Dark Mode Toggle */}
      <DarkModeToggle
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* Category Filter */}
      <label>Filter by Category: </label>
      <select value={category} onChange={handleCategoryChange}>
        <option value="all">All</option>
        <option value="fruits">Fruits</option>
        <option value="dairy">Dairy</option>
        <option value="vegetables">Vegetables</option>
      </select>

      {/* Product List */}
      <ProductList
        category={category}
        addToCart={addToCart}
      />

      {/* Cart */}
      <Cart cart={cart} />
    </div>
  );
}

export default App;
