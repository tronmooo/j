import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Calendar, Bell, PawPrint, ClipboardList, Utensils, Users, LifeBuoy, User } from "lucide-react";

const bottomNavItems = [
  { path: "/", label: "Home", icon: <Home /> },
  { path: "/calendar", label: "Calendar", icon: <Calendar /> },
  { path: "/reminders", label: "Reminders", icon: <Bell /> },
  { path: "/pets", label: "Pets", icon: <PawPrint /> },
  { path: "/behavior", label: "Behavior", icon: <ClipboardList /> },
  { path: "/nutrition", label: "Nutrition", icon: <Utensils /> },
  { path: "/community", label: "Community", icon: <Users /> },
  { path: "/emergency", label: "Emergency", icon: <LifeBuoy /> },
  { path: "/profile", label: "Profile", icon: <User /> },
];

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  return (
    <div className="flex flex-col min-h-screen bg-[#f7f8fa]">
      <main style={{ flex: 1, width: "100%", maxWidth: 480, margin: "0 auto", paddingBottom: 72 }}>{children}</main>
      <nav
        className="fixed bottom-0 left-0 right-0 z-20"
        style={{
          background: "#fff",
          borderTop: "1px solid #eee",
          display: "flex",
          overflowX: "auto",
          justifyContent: "flex-start",
          alignItems: "center",
          height: 60,
          boxShadow: "0 -2px 16px #0001",
          maxWidth: 480,
          margin: "0 auto",
          padding: "0 4px",
        }}
      >
        {bottomNavItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              flex: "0 0 70px",
              textAlign: "center",
              color: location.pathname === item.path ? "#4f8cff" : "#888",
              textDecoration: "none",
              fontWeight: location.pathname === item.path ? 700 : 500,
              fontSize: 13,
              padding: "4px 0 0 0",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
            aria-current={location.pathname === item.path ? "page" : undefined}
          >
            <span style={{ fontSize: 22 }}>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
