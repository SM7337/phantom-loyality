import { Link } from "react-router";

// Shown on user pages when the user has no business selected / joined yet.
export const NoBusiness = () => (
  <div className="cd">
    <h3>No business selected</h3>
    <p className="mut" style={{ marginBottom: 14 }}>
      Pick one of your loyalty businesses first.
    </p>
    <Link to="/dashboard/user/businesses" className="btn">
      Choose business
    </Link>
  </div>
);
