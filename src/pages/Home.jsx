import { Link } from "react-router-dom";
import { items } from "../data/items.js";
import ReturnSchedule from "../components/ReturnSchedule.jsx";

function Home() {
  return (
    <>
      <section className="hero">
        <h1>Find your bus to IIUC</h1>
        <p>
          Type the name of your area and see which bus passes there and when it starts.
          We have {items.length} starting points.
        </p>
        <Link to="/items" className="button">Search buses</Link>
      </section>
      <ReturnSchedule />
    </>
  );
}

export default Home;
