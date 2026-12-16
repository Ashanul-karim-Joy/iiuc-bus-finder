import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

function ItemsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(items.map((item) => item.category))];
  const text = search.trim().toLowerCase();

  const found = items.filter((item) => {
    const words = (item.name + " " + item.stops.join(" ")).toLowerCase();
    const matchesText = words.includes(text);
    const matchesCategory = category === "All" || item.category === category;
    return matchesText && matchesCategory;
  });

  return (
    <>
      <h1>All buses</h1>
      <input
        type="search"
        className="search"
        placeholder="Search a place, e.g. GEC or Oxygen"
        aria-label="Search by place or stop"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div className="filters">
        {categories.map((name) => (
          <button
            key={name}
            className={name === category ? "chip selected" : "chip"}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <p className="count">Showing {found.length} of {items.length}</p>

      {found.length === 0 ? (
        <p className="panel">Nothing found. Try another place name.</p>
      ) : (
        <div className="grid">
          {found.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </>
  );
}

export default ItemsPage;
