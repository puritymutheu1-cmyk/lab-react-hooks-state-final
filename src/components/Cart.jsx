import React from 'react'


function Cart({ cart }) {
  return (
    <div>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <p key={index}>{item.name}</p>
        ))
      )}
    </div>
  );
}

export default Cart;