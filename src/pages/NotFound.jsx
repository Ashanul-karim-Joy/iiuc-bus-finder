import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="panel">
      <h1>404: Page not found</h1>
      <p>This stop is not on our route.</p>
      <Link to="/" className="button">Go home</Link>
    </section>
  );
}

export default NotFound;
