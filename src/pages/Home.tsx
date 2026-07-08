import { useState } from "react";
import Hero from "../components/Hero";
import CategoryFilter from "../components/CategoryFilter";
import ProductGrid from "../components/ProductGrid";
import blenderImg from "../assets/images/blender.png";
import platesImg from "../assets/images/plates.png";
import skilletImg from "../assets/images/skillet.png";
import "../styles/Home.css";

const products = [
  {
    id: "1",
    img: skilletImg,
    title: "Signature Cast Iron Skillet",
    price: "145,000",
    category: "Cookware",
  },
  {
    id: "2",
    img: platesImg,
    title: "Hand-Glazed Ceramic Plate Set",
    price: "85,000",
    category: "Tableware",
  },
  {
    id: "3",
    img: blenderImg,
    title: "Precision Power Blender",
    price: "290,000",
    category: "Appliances",
  },
];

export default function Home() {
  // holding the active category
  const [selected, setSelected] = useState("All");

  // show everything on All, otherwise just the matching ones
  const filteredProducts =
    selected === "All"
      ? products
      : products.filter((product) => product.category === selected);

  return (
    <div className="home-container">
      <Hero />
      <CategoryFilter selected={selected} setSelected={setSelected} />
      <ProductGrid products={filteredProducts} />
    </div>
  );
}
