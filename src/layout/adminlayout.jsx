
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Offcanvas } from "react-bootstrap";
import { FiMenu, FiCalendar } from "react-icons/fi";
import AdminSidebar from "../admin/components/Adminsidebar";

export default function AdminLayout() {
  const [show, setShow] = useState(false);

  const today = new Date().toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div
      className="d-flex vh-100 overflow-hidden"
      style={{ backgroundColor: "#F5F6F8" }}
    >
      {/* Desktop Sidebar */}
      <aside
        className="d-none d-lg-flex flex-shrink-0 h-100"
        style={{ width: "245px" }}
      >
        <AdminSidebar />
      </aside>

      {/* Mobile Sidebar */}
      <Offcanvas
        show={show}
        onHide={() => setShow(false)}
        responsive="lg"
        className="d-lg-none bg-white"
        style={{ width: "270px" }}
      >
        <Offcanvas.Header
          closeButton
          className="border-bottom px-4 py-3"
        >
          <Offcanvas.Title className="fw-bold">
            SHE ZONE
          </Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body className="p-0">
          <AdminSidebar onNavigate={() => setShow(false)} />
        </Offcanvas.Body>
      </Offcanvas>

      {/* Main Content */}
      <main className="flex-grow-1 min-w-0 h-100 d-flex flex-column overflow-hidden">

        {/* Top Header */}
            <div className="d-flex align-items-center gap-3">
              <button
                type="button"
                className="btn btn-light border-0 d-lg-none"
                onClick={() => setShow(true)}
              >
                <FiMenu size={21} />
              </button>
            </div>
        <div className="flex-grow-1 overflow-y-auto p-3 p-md-4 p-xl-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
