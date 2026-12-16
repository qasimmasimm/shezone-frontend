
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext.jsx";

import {
  FiGrid,
  FiPlus,
  FiPackage,
  FiImage,
  FiLayers,
  FiExternalLink,
  FiLogOut,
  FiSpeaker,
} from "react-icons/fi";

export default function AdminSidebar({ onNavigate }) {
  const { logout } = useContext(UserContext);

  const mainLinks = [
    { name: "Overview", path: "/admin", icon: FiGrid, end: true },
    { name: "Add Products", path: "/admin/add-products", icon: FiPlus },
    { name: "Manage Products", path: "/admin/products-settings", icon: FiPackage },
  ];

  const storeLinks = [
    { name: "Banners Settings", path: "/admin/banners", icon: FiImage },
    { name: "Announcement Bar", path: "/admin/announcement", icon: FiSpeaker },
    { name: "Other Banners", path: "/admin/other-banners", icon: FiLayers },
  ];

  const renderLinks = (links) =>
    links.map((link) => {
      const Icon = link.icon;

      return (
        <NavLink
          key={link.path}
          to={link.path}
          end={link.end}
          onClick={onNavigate}
          className={({ isActive }) =>
            `nav-link d-flex align-items-center gap-3 rounded-3 px-3 py-2 ${
              isActive
                ? "bg-light text-dark fw-semibold"
                : "text-secondary"
            }`
          }
          style={{ fontSize: "13px" }}
        >
          <Icon size={18} strokeWidth={1.7} />
          <span>{link.name}</span>
        </NavLink>
      );
    });

  return (
    <div className="d-flex flex-column bg-white border-end w-100 h-100 px-3">

      {/* Brand */}
      <div className="px-2 py-4">
        <h5 className="fw-bold mb-1 text-dark">
          SHE ZONE
        </h5>
        <small className="text-secondary">
          Store Administration
        </small>
      </div>

      <hr className="border-light mt-0 mb-3" />

      {/* Main Menu */}
      <small className="text-secondary fw-semibold px-2 mb-2"
        style={{ fontSize: "10px", letterSpacing: "1px" }}
      >
        MAIN MENU
      </small>

      <nav className="nav flex-column gap-1">
        {renderLinks(mainLinks)}
      </nav>

      {/* Store Settings */}
      <div className="mt-4">
        <small
          className="text-secondary fw-semibold px-2 mb-2 d-block"
          style={{ fontSize: "10px", letterSpacing: "1px" }}
        >
          STORE SETTINGS
        </small>

        <nav className="nav flex-column gap-1">
          {renderLinks(storeLinks)}
        </nav>
      </div>

      {/* Store Link */}
      <div className="mt-4">
        <NavLink
          to="/"
          onClick={onNavigate}
          className="nav-link d-flex align-items-center gap-3 px-3 py-2 text-secondary"
          style={{ fontSize: "13px" }}
        >
          <FiExternalLink size={18} />
          Back to Store
        </NavLink>
      </div>

      {/* Logout */}
      <div className="mt-auto py-3">
        <hr className="border-light" />

        <button
          onClick={logout}
          className="btn btn-light w-100 d-flex align-items-center gap-3 px-3 py-2 text-secondary border-0"
          style={{ fontSize: "13px" }}
        >
          <FiLogOut size={18} />
          Logout
        </button>
      </div>

    </div>
  );
}
