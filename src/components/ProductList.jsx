
import React from 'react';
import ProductCard from './ProductCard';

export const sampleProducts = [
  { id: 1, name: 'Apple', price: '$1.00', category: 'fruits', inStock: true },
  { id: 2, name: 'Bananas', price: '$0.50', category: 'fruits', inStock: true },
  { id: 3, name: 'Carrots', price: '$1.00', category: 'vegetables', inStock: false },
  { id: 4, name: 'Milk', price: '$2.50', category: 'dairy', inStock: true }
];

function ProductList({ category, addToCart }) {
  const filteredProducts =
    category === 'all'
      ? sampleProducts
      : sampleProducts.filter(p => p.category === category);

  return (
    <div>
      <h2>Available Products</h2>

      {filteredProducts.length === 0 ? (
        <p>no products available</p>
      ) : (
        filteredProducts.map(item => (
          <ProductCard
            key={item.id}
            product={item}
            addToCart={addToCart}
          />
        ))
      )}
    </div>
  );
}

export default ProductList;