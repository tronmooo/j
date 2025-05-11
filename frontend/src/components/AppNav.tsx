import { Link, useLocation } from "react-router-dom";

const navItems = [
  { path: "/profile", label: "Profile" },
  { path: "/pets", label: "Pets" },
  { path: "/nutrition", label: "Nutrition" },
  { path: "/appointments", label: "Appointments" },
  { path: "/forum", label: "Forum" },
  { path: "/find-vets", label: "Find Vets" },
];

export default function AppNav() {
  const location = useLocation();
  return (
    <nav style={{
      display: "flex", gap: 16, padding: 16, background: "#f7f7fa", borderBottom: "1px solid #ddd"
    }}>
      {navItems.map(item => (
        <Link
          key={item.path}
          to={item.path}
          style={{
            color: location.pathname === item.path ? "#0070f3" : "#333",
            textDecoration: "none",
            fontWeight: location.pathname === item.path ? 700 : 400
          }}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
