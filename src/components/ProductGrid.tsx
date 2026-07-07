import "../styles/ProductGrid.css";
import ProductCard from "./ProductCard";
import blenderImg from "../assets/images/blender.png";
import platesImg from "../assets/images/plates.png";
import skilletImg from "../assets/images/skillet.png";

const products = [
  {
    id: "1",
    img: skilletImg,
    title: "Signature Cast Iron Skillet",
    price: "145,000",
  },
  {
    id: "2",
    img: platesImg,
    title: "Hand-Glazed Ceramic Plate Set",
    price: "85,000",
  },
  {
    id: "3",
    img: blenderImg,
    title: "Precision Power Blender",
    price: "290,000",
  },
];

export default function ProductGrid() {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          img={product.img}
          title={product.title}
          price={product.price}
        />
      ))}
    </div>
  );
}
