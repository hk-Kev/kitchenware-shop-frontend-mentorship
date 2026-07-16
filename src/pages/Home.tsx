import { useState } from "react";
import Hero from "../components/Hero";
import CategoryFilter from "../components/CategoryFilter";
import ProductCard from "../components/ProductCard";
import { mockProducts, type Product } from "../data/mockProducts";
import "../styles/Home.css";
import "../styles/ProductGrid.css";

export default function Home() {
  // holding the active category
  const [selected, setSelected] = useState("All");

  // show everything on All, otherwise just the matching ones
  const filteredProducts =
    selected === "All"
      ? mockProducts
      : mockProducts.filter((product) => product.category === selected);

  // grabbing one from each category for the featured section
  const cookware = filteredProducts.find((p) => p.category === "Cookware");
  const tableware = filteredProducts.find((p) => p.category === "Tableware");
  const appliances = filteredProducts.find((p) => p.category === "Appliances");

  // stick them in an array, skip any that aren't there (e.g. when a filter is on)
  const featured: Product[] = [];
  if (cookware) featured.push(cookware);
  if (tableware) featured.push(tableware);
  if (appliances) featured.push(appliances);

  return (
    <div className="home-container">
      <Hero />
      <CategoryFilter selected={selected} setSelected={setSelected} />
      {/* using the card component so stars show up here too */}
      <div className="product-grid">
        {featured.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            img={product.images[0]}
            title={product.title}
            price={product.price}
            rating={product.rating}
            reviewCount={product.reviewCount}
          />
        ))}
      </div>
    </div>
  );
}
