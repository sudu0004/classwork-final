import React, { useEffect, useState } from "react";
import Handlebars from "handlebars";

/* 1. Register custom helper */
Handlebars.registerHelper("formatCurrency", function (value) {
  return `$${Number(value).toFixed(2)}`;
});

/* 2. Define & compile the template (UPDATED WITH IMAGE) */
const TEMPLATE_SOURCE = `
  <div class="product-card">
    <!-- Added Image -->
    <img src="{{thumbnail}}" alt="{{title}}" class="product-image" />
    
    <div class="product-info">
      <h2 class="product-title">{{title}}</h2>
      <p class="product-price">{{formatCurrency price}}</p>
      <p class="product-discount">Discount: {{discountPercentage}}%</p>

      <ul class="product-tags">
        {{#each tags}}
          <li class="product-tag{{#if @first}} product-tag--primary{{/if}}">
            {{this}}
          </li>
        {{/each}}
      </ul>
    </div>
  </div>
`;

const compiledTemplate = Handlebars.compile(TEMPLATE_SOURCE);

export default function ProductCard() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchProduct() {
      try {
        const res = await fetch("https://dummyjson.com/products/1");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) setProduct(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchProduct();
    return () => { cancelled = true; };
  }, []);

  if (loading) return <p className="product-loading">Loading product…</p>;
  if (error) return <p className="product-error">Error: {error}</p>;
  if (!product) return <p className="product-empty">No product found.</p>;

  return (
    <div dangerouslySetInnerHTML={{ __html: compiledTemplate(product) }} />
  );
}