import { returnBuses } from "../data/items.js";

function ReturnSchedule() {
  return (
    <section className="panel">
      <h2>Return buses from IIUC</h2>
      <ul className="return-list">
        {returnBuses.map((bus) => (
          <li key={bus.id}>
            <p className="times">
              {bus.female && <span>Female <strong>{bus.female}</strong></span>}
              <span>Male <strong>{bus.male}</strong></span>
            </p>
            <p className="muted">{bus.route}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ReturnSchedule;
