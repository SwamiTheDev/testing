import React from "react";

function Product() {
  return (
    <div style={{ border: "2px black solid", padding: "40px", width: "200px" }}>
      <h1>Product Details</h1>

      <div data-testid="product-card">
        <h2 data-testid="product-name">iPhone 16</h2>

        <p data-testid="product-price">₹79999</p>

        <p data-testid="product-stock">In Stock</p>

        <button data-testid="add-to-cart">Add to Cart</button>
      </div>
    </div>
  );
}

export default Product;
