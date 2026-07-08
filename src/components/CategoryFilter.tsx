import "../styles/CategoryFilter.css";

interface CategoryFilterProp {
  selected: string;
  setSelected: (category: string) => void;
}

const categories = ["All", "Cookware", "Tableware", "Appliances"];

export default function CategoryFilter({
  selected,
  setSelected,
}: CategoryFilterProp) {
  return (
    <div className="category-btns">
      {categories.map((category) => (
        <button
          key={category}
          // light up the one that's picked
          className={selected === category ? "active" : ""}
          onClick={() => setSelected(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
