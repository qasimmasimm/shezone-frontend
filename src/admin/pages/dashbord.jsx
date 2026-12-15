import { useContext } from "react";
import { Link } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import { ProductsContext } from "../../context/ProductContext.jsx";
import { CategoryContext } from "../../context/categoriesContext.jsx";
import AdminProduct from "../components/productcard.jsx";

export default function Dashboard() {
  const { products } = useContext(ProductsContext);
  const { category } = useContext(CategoryContext);
  return (
    <>
      <div className="container-fluid py-3">
        {/* welcome section */}
        <section className="d-flex justify-content-between">
          <h1>Welcome Back, Admin</h1> <span>date</span>
        </section>
        {/* quick check cols */}
        <section>
          <Row className="g-3">
            <Col className="bg-light p-3 rounded-2 mx-2">
              <span className="fw-semibold"> {products.length}</span>
              <br />
              <span>TOTAL PRODUCTS</span>
            </Col>
            <Col className="bg-light p-3 rounded-2 mx-2">
              <span className="fw-semibold"> {category.length}</span>
              <br />
              <span>TOTAL CATEGORIES</span>
            </Col>
            <Col className="bg-light p-3 rounded-2 mx-2">
              <span>TOTAL VISITORS</span>
              <br />
              201
            </Col>
            <Col className="bg-light p-3 rounded-2 mx-2">
              <span>PAGE VIEWS</span>
              <br />
              70
            </Col>
          </Row>
        </section>
        {/* quick links */}
        <section className="my-3">
          <Row className="g-3">
            <Col className="bg-light py-5 rounded-2 mx-2 d-flex justify-content-center align-items-center">
              <Link to={"/admin/products"} className="text-decoration-none">
                Manage Products
              </Link>
            </Col>
            <Col className="bg-light py-5 rounded-2 mx-2 d-flex justify-content-center align-items-center">
              <Link to={"/admin/banners"} className="text-decoration-none">
                Manage Banners
              </Link>
            </Col>
            <Col className="bg-light py-5 rounded-2 mx-2 d-flex justify-content-center align-items-center">
              <Link to={"/admin/announcement"} className="text-decoration-none">
                Manage Announcemnts
              </Link>
            </Col>
          </Row>
        </section>
        {/* recent products */}
        <section className="py-3 py-md-4">
          <Row className="g-4">
            <Col lg={7}>
              <div className="bg-light rounded-3 p-3 p-md-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="fw-semibold mb-0">Recent Products</h5>
                  <Link
                    to="/admin/products"
                    className="text-decoration-none small"
                  >
                    View All
                  </Link>
                </div>

                {/* Scrollable products */}
                <div
                  style={{
                    maxHeight: "55vh",
                    overflowY: "auto",
                    overflowX: "hidden",
                  }}
                  className="pe-2"
                >
                  <AdminProduct />
                </div>
              </div>
            </Col>

            <Col lg={5}>
              <div className="bg-white border rounded-3 p-3 p-md-4 h-100">
                <h5 className="fw-semibold mb-4">Website Overview</h5>
                {/* Visitors chart */}
              </div>
            </Col>
          </Row>
        </section>
      </div>
    </>
  );
}
