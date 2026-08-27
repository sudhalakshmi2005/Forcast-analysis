import { NavLink } from "react-router-dom";

const links = [
  ["📊", "Dashboard", "/"],
  ["💵", "Cash Forecast", "/forecast"],
  ["📥", "Receivables", "/receivables"],
  ["📤", "Payables", "/payables"],
  ["⚠️", "Shortfalls", "/shortfalls"],
  ["🔄", "What-If Scenarios", "/scenarios"],
  ["🤖", "AI Assistant", "/ai-assistant"]
];

export default function Sidebar() {

  return (
    <aside className="sidebar">

      <div className="brand">

        <div className="brand-icon">
          ₹
        </div>

        <div>
          <strong>Treasury</strong>
          <span>Cash Forecast</span>
        </div>

      </div>

      <nav>

        {links.map(
          ([icon, label, path]) => (

            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `nav-item ${
                  isActive
                    ? "active"
                    : ""
                }`
              }
            >

              <span>
                {icon}
              </span>

              {label}

            </NavLink>
          )
        )}

      </nav>

      <div className="sidebar-footer">
        <span className="online-dot" />
        Demo environment
      </div>

    </aside>
  );
}