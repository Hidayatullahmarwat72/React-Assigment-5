import React from "react";
import Counter from "./Counter";
import ProductLike from "./ProductLike";

function App() {
  return (
    <div>
      <Counter />

      <h2 style={{ textAlign: "center" }}>Products</h2>

      <ProductLike productName="Laptop" />
      <ProductLike productName="Phone" />
      <ProductLike productName="Headphones" />
    </div>
  );
}

export default App;