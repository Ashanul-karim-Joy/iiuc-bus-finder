import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <Link to={`/items/${item.id}`} className="card">
      <span className="tag">{item.category}</span>
      <h2>{item.name}</h2>
      <p className="times">
        <span>Morning <strong>{item.morningTime}</strong></span>
        <span>Late <strong>{item.lateTime || "No bus"}</strong></span>
      </p>
      <p className="muted">{item.stops.join(" → ")}</p>
    </Link>
  );
}

export default ItemCard;
