import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Offcanvas } from "react-bootstrap";
import AdminSidebar from "../admin/components/Adminsidebar";
import { FaBars } from "react-icons/fa";

export default function AdminLayout() {
  const [show, setShow] = useState(false);
  return (
    <div className="d-flex vh-100 overflow-hidden" style={{ height: "100dvh" }}>
      <aside className="d-none d-lg-flex flex-shrink-0 col-lg-3 col-xl-3 bg-dark h-100 overflow-y-auto">
        <AdminSidebar />
      </aside>
      <Offcanvas
        show={show}
        onHide={() => setShow(false)}
        responsive="lg"
        className="d-lg-none"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>KHADDI</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0">
          <AdminSidebar onNavigate={() => setShow(false)} />
        </Offcanvas.Body>
      </Offcanvas>
      <main className="flex-grow-1 min-w-0 h-100 d-flex flex-column overflow-hidden">
        <div className="d-lg-none border-bottom p-3 d-flex align-items-center gap-3 flex-shrink-0">
          <FaBars role="button" size={20} onClick={() => setShow(true)} />
          <h5 className="mb-0">SHE ZONE</h5>
        </div>
        <div className="flex-grow-1 overflow-y-auto p-3 p-lg-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
