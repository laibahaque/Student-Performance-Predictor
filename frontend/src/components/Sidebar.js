import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar-card">
      <h3>Quick Navigation</h3>
      <NavLink to="/">Overview</NavLink>
      <NavLink to="/predict">Prediction Tool</NavLink>
      <NavLink to="/dashboard">Analytics</NavLink>
      <NavLink to="/about">Project Details</NavLink>
    </aside>
  );
}

export default Sidebar;
