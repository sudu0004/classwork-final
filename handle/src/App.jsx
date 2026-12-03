import React from "react";
import ProductCard from "./components/ProductCard.jsx";
import "./styles/product-card.css";

export default function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Product Card</h1>
      <ProductCard />
    </div>
  );
}