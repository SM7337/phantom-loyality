import { Link } from "react-router";

// Shown on cashier pages when no employer is selected yet.
export const NoEmployer = () => (
  <div className="cd">
    <h3>No employer selected</h3>
    <p className="mut" style={{ marginBottom: 14 }}>
      Pick the business you are working for first.
    </p>
    <Link to="/dashboard/cashier/employers" className="btn">
      Choose employer
    </Link>
  </div>
);
