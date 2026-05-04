
import React, { useState } from 'react';
import ProductList from './components/ProductList';
import DarkModeToggle from './components/DarkModeToggle';
import Cart from './components/Cart';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState('all');

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  return (
    <div className={darkMode ? "dark" : "light"}>
      <h1>🛒 Grocery Store</h1>

      <p>Welcome! Shop what you need and add items to your cart.</p>

      <DarkModeToggle
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <label>Filter by Category: </label>

      <select value={category} onChange={handleCategoryChange}>
        <option value="all">All</option>
        <option value="fruits">Fruits</option>
        <option value="dairy">Dairy</option>
        <option value="vegetables">Vegetables</option>
      </select>

      <ProductList
        category={category}
        addToCart={addToCart}
      />

      <Cart cart={cart} />
    </div>
  );
}

export default App;