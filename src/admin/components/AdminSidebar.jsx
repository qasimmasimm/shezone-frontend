import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext.jsx";

export default function AdminSidebar({ onNavigate }) {
  const { logout } = useContext(UserContext);

  const links = [
    { name: "Dashboard", path: "/admin", icon: "bi-grid" },
    { name: "Add Products", path: "/admin/add-products", icon: "bi-plus-lg" },
    { name: "Manage Products", path: "/admin/products-settings", icon: "bi-box-seam" },
    { name: "Banners Settings", path: "/admin/banners", icon: "bi-images" },
    {
      name: "Announcement Bar",
      path: "/admin/announcement",
      icon: "bi-megaphone",
    },
    {
      name: "Other Banners",
      path: "/admin/other-banners",
      icon: "bi-collection",
    },
    {
      name: "Back to Store",
      path: "/",
      icon: "bi-collection",
    },
  ];

  return (
    <div className="d-flex flex-column bg-dark text-white max-vh-100 w-100 p-3">
      <h3 className="text-center py-4">SHE ZONE</h3>
      <hr />
      <nav className="nav nav-pills flex-column gap-2 small">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/admin"}
            onClick={onNavigate}
            className={({ isActive }) =>
              `nav-link text-white d-flex align-items-center gap-3 ${
                isActive ? "active bg-secondary" : ""
              }`
            }
          >
            <i className={`bi ${link.icon}`}></i>
            <small>{link.name}</small>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto pt-4">
        <hr />
        <button onClick={logout} className="btn btn-outline-light w-100">
          <i className="bi bi-box-arrow-right me-2"></i>
          Logout
        </button>
      </div>
    </div>
  );
}
