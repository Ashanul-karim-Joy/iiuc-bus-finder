import { Link, useParams } from "react-router-dom";
import { items } from "../data/items.js";

function ItemDetail() {
  const { id } = useParams();
  const item = items.find((one) => one.id === Number(id));

  if (!item) {
    return (
      <section className="panel">
        <h1>Bus not found</h1>
        <p>There is no bus with the id "{id}".</p>
        <Link to="/items" className="button">Back to the list</Link>
      </section>
    );
  }

  return (
    <section className="panel">
      <span className="tag">{item.category}</span>
      <h1>{item.name}</h1>
      <p className="times">
        <span>Morning <strong>{item.morningTime}</strong></span>
        <span>Late <strong>{item.lateTime || "No bus"}</strong></span>
      </p>
      <p>For male and female students.</p>

      {item.note && <p className="muted">{item.note}</p>}

      <h2>Route</h2>
      <ol className="route">
        {item.stops.map((stop) => (
          <li key={stop}>{stop}</li>
        ))}
      </ol>

      <Link to="/items" className="button">Back to the list</Link>
    </section>
  );
}

export default ItemDetail;
