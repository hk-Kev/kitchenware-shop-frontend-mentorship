import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { mockProducts } from "../data/mockProducts";
import ProductCard from "../components/ProductCard";
import "../styles/Catalog.css";

// the categories we let people filter by
const categories = ["Cookware", "Tableware", "Appliances"];

export default function Catalog() {
  // reading the url stuff
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category");

  // how we wanna sort by price, empty means no sorting
  const [sortOrder, setSortOrder] = useState("");

  // ticking/unticking a box updates the url
  function handleCheck(category: string) {
    if (activeCategory === category) {
      // already picked so clear it and show everything
      setSearchParams({});
    } else {
      // set the category in the url
      setSearchParams({ category: category });
    }
  }

  // if there's a category show only those, otherwise show all
  const filteredProducts = activeCategory
    ? mockProducts.filter((product) => product.category === activeCategory)
    : mockProducts;

  // copy the list so we don't mess up the original, then sort it
  const sortedProducts = [...filteredProducts];

  // fixing the price strings, pull out the commas so we get real numbers
  if (sortOrder === "low") {
    sortedProducts.sort(
      (a, b) =>
        Number(a.price.replace(/,/g, "")) - Number(b.price.replace(/,/g, "")),
    );
  } else if (sortOrder === "high") {
    sortedProducts.sort(
      (a, b) =>
        Number(b.price.replace(/,/g, "")) - Number(a.price.replace(/,/g, "")),
    );
  }

  return (
    <div className="catalog-container">
      {/* left side, the filters */}
      <aside className="catalog-sidebar">
        <h2>Categories</h2>

        {/* the All option, clears the category so we see everything */}
        <label className="filter-row">
          <input
            type="checkbox"
            checked={!activeCategory}
            onChange={() => setSearchParams({})}
          />
          All
        </label>

        {categories.map((category) => (
          <label key={category} className="filter-row">
            <input
              type="checkbox"
              checked={activeCategory === category}
              onChange={() => handleCheck(category)}
            />
            {category}
          </label>
        ))}

        {/* sort by price radios */}
        <h2 className="sort-heading">Sort by Price</h2>
        <label className="filter-row">
          <input
            type="radio"
            name="sort"
            checked={sortOrder === "low"}
            onChange={() => setSortOrder("low")}
          />
          Low to High
        </label>
        <label className="filter-row">
          <input
            type="radio"
            name="sort"
            checked={sortOrder === "high"}
            onChange={() => setSortOrder("high")}
          />
          High to Low
        </label>
      </aside>

      {/* right side, the products */}
      <section className="catalog-grid">
        {/* mapping the cards */}
        {sortedProducts.map((product) => (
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
      </section>
    </div>
  );
}
