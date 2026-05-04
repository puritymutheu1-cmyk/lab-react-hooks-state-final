import React from 'react'
import ProductCard from './ProductCard'

// Sample product data (for display purposes only)
export const sampleProducts = [
  { id: 1, name: 'Apple', price: '$1.00', category: 'Fruits', inStock: true },
  { id: 2, name: "Bananas", price: "$0.50", category: "Fruits", inStock: true },
  { id: 3, name: "Carrots", price: "$1.00", category: "Vegetables", inStock: false },
  { id: 4, name: "Milk", price: "$2.50", category: "Dairy", inStock: false }
]

function ProductList({ category, addToCart }) {
  // Filter products based on the selected category
  const filteredProducts = category === 'all' 
    ? sampleProducts
    : sampleProducts.filter(item => item.category.toLowerCase() === category.toLowerCase());

  return (
    <div>
      <h2>Available Products</h2>

      {/* TODO: Filter sample data using selected category */}
      {filteredProducts.map((item) => (
        <ProductCard key={item.id} product={item} addToCart={addToCart} />
      ))}
    </div>
  )
}

export default ProductList
