import { useContext } from "react";
import { Link } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import { ProductsContext } from "../../context/ProductContext.jsx";
import { CategoryContext } from "../../context/categoriesContext.jsx";
import AdminProduct from "../components/productcard.jsx";
import {
  FiPackage,
  FiLayers,
  FiUsers,
  FiEye,
  FiPlus,
  FiSettings,
  FiImage,
  FiArrowUpRight,
} from "react-icons/fi";

export default function Dashboard({ user }) {
  const { products } = useContext(ProductsContext);
  const { category } = useContext(CategoryContext);

  const stats = [
    {
      title: "Total Products",
      value: products?.length || 0,
      icon: FiPackage,
    },
    {
      title: "Total Categories",
      value: category?.length || 0,
      icon: FiLayers,
    },
    {
      title: "Total Visitors",
      value: 201,
      icon: FiUsers,
    },
    {
      title: "Page Views",
      value: 76,
      icon: FiEye,
    },
  ];

  const quickLinks = [
    {
      title: "Add New Product",
      description: "Add products to your store",
      path: "/admin/add-products",
      icon: FiPlus,
    },
    {
      title: "Manage Products",
      description: "Edit or remove products",
      path: "/admin/products-settings",
      icon: FiSettings,
    },
    {
      title: "Manage Banners",
      description: "Update your store banners",
      path: "/admin/banners",
      icon: FiImage,
    },
  ];
  return (
    <div className="container-fluid p-0">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h5 className="fw-semibold mb-1">
            Welcome Back, {user?.name || "Admin"}
          </h5>
          <p className="text-secondary small mb-0">
            Monitor and manage your online store.
          </p>
        </div>

        <span className="text-secondary small">
          {new Date().toLocaleDateString("en-PK", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
      </div>
      <Row className="g-3 mb-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Col xs={6} xl={3} key={stat.title}>
              <div className="bg-white border rounded-3 p-3 p-md-4 h-100">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <span className="text-secondary small">{stat.title}</span>
                  <div className="bg-light rounded-circle p-2">
                    <Icon size={18} className="text-dark" />
                  </div>
                </div>
                <h3 className="fw-semibold mb-0">{stat.value}</h3>
              </div>
            </Col>
          );
        })}
      </Row>
      <section className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="fw-semibold mb-0">Quick Actions</h6>
          <span className="text-secondary small">Store management</span>
        </div>
        <Row className="g-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Col md={4} key={item.title}>
                <Link to={item.path} className="text-decoration-none text-dark">
                  <div className="bg-white border rounded-3 p-3 p-md-4 h-100">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div className="bg-light rounded-3 p-2">
                        <Icon size={20} />
                      </div>

                      <FiArrowUpRight size={18} className="text-secondary" />
                    </div>

                    <h6 className="fw-semibold mb-1">{item.title}</h6>

                    <p className="text-secondary small mb-0">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </Col>
            );
          })}
        </Row>
      </section>
      <Row className="g-3 " style={{ height: "60vh" }}>
        <Col lg={7} className="h-100 bg-white border rounded-3">
          <div className="h-100 overflow-y-auto">
            <AdminProduct limit={6} />
          </div>
        </Col>

        <Col lg={5} className="h-100">
          <div className="bg-white border rounded-3 p-3 p-md-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h6 className="fw-semibold mb-0">Website Overview</h6>
              <FiArrowUpRight size={18} className="text-secondary" />
            </div>

            <div className="border-bottom pb-3 mb-3">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary small">Total Visitors</span>
                <span className="fw-semibold small">201</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-secondary small">Page Views</span>
                <span className="fw-semibold small">76</span>
              </div>
            </div>

            <div className="bg-light rounded-3 p-3">
              <h6 className="fw-semibold small mb-2">Store Information</h6>
              <p className="text-secondary small mb-0">
                You currently have {products?.length || 0} products across{" "}
                {category?.length || 0} categories. Keep your product catalog
                and store banners updated.
              </p>
            </div>

            <Link
              to="/admin/announcement"
              className="btn btn-light border w-100 mt-3 small"
            >
              Manage Store Announcements
            </Link>
          </div>
        </Col>
      </Row>
    </div>
  );
}
