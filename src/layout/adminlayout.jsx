import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Offcanvas, Button } from "react-bootstrap";
import AdminSidebar from "../admin/components/Adminsidebar";
import { FaBars } from "react-icons/fa";

export default function AdminLayout() {
    const [show, setShow] = useState(false);

    return (
        <div className="d-flex min-vh-100">
            <aside className="d-none d-lg-flex col-xl-3 bg-dark max-vh-100">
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
            <main className="flex-grow-1 min-w-0">
                <div className="d-lg-none border-bottom p-3 d-flex align-items-center gap-3">
                    <FaBars
                        variant="dark"
                        onClick={() => setShow(true)}
                    />
                    <h5 className="mb-0">SHE ZONE</h5>
                </div>

                <div className="p-3 p-lg-4">
                    <Outlet />
                </div>

            </main>
        </div>
    );
}
