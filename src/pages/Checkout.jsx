import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import { ProductsContext } from "../context/ProductContext";
import { getImageUrl } from "../utils/urlHelpers";

const WHATSAPP_NUMBER = "923334483175";

export default function Checkout() {
  const {
    API_URL,
    cartItems,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    clearCart,
  } = useContext(ProductsContext);

  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!cartItems.length) return;

    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("fullName") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const city = String(formData.get("city") || "").trim();
    const address = String(formData.get("address") || "").trim();
    const paymentMethod = String(formData.get("paymentMethod") || "Cash on Delivery");
    const notes = String(formData.get("notes") || "").trim();

    const itemLines = cartItems
      .map((item, idx) => {
        const unitFinal =
          item.price - (item.price * (item.discountPercentage || 0)) / 100;
        const lineTotal = Math.round(unitFinal * item.quantity);
        return `${idx + 1}. ${item.name} (Size: ${item.size}) x ${item.quantity} = Rs. ${lineTotal.toLocaleString("en-PK")}`;
      })
      .join("\n");

    const message = [
      "New Order - She Zone",
      "",
      `Customer: ${fullName}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `City: ${city}`,
      `Address: ${address}`,
      `Payment: ${paymentMethod}`,
      notes ? `Notes: ${notes}` : null,
      "",
      "Order Items:",
      itemLines,
      "",
      `Subtotal: Rs. ${Math.round(cartSubtotal).toLocaleString("en-PK")}`,
      cartDiscount > 0
        ? `Discount: - Rs. ${Math.round(cartDiscount).toLocaleString("en-PK")}`
        : null,
      `Total Payable: Rs. ${Math.round(cartTotal).toLocaleString("en-PK")}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    setOrderPlaced(true);
    clearCart();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (orderPlaced) {
    return (
      <Container className="py-5 my-4 text-center" style={{ maxWidth: "560px" }}>
        <FaCheckCircle size={48} className="text-success mb-3" />
        <h1 className="mb-2" style={{ fontSize: "32px", lineHeight: "38px" }}>
          Order Sent to WhatsApp
        </h1>
        <p className="text-secondary mb-4">
          Your cart has been cleared. If WhatsApp did not open automatically,
          click the button below to send your order details.
        </p>
        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success rounded-0 px-4 py-2 d-inline-flex align-items-center justify-content-center gap-2 fs-6"
          >
            <FaWhatsapp size={18} /> Open WhatsApp Order
          </a>
          <Link to="/shop" className="btn btn-dark rounded-0 px-4 py-2 fs-6">
            Continue Shopping
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container fluid className="p-4 py-md-5">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small mb-0">
          <li className="breadcrumb-item">
            <Link to="/" className="text-secondary text-decoration-none fs-6">
              Home
            </Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/shop" className="text-secondary text-decoration-none fs-6">
              Shop
            </Link>
          </li>
          <li className="breadcrumb-item active text-dark fs-6" aria-current="page">
            Checkout
          </li>
        </ol>
      </nav>

      <h1 className="mb-4" style={{ fontSize: "36px", lineHeight: "42px" }}>
        Checkout
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-5 border bg-light">
          <p className="mb-3">Your shopping bag is currently empty.</p>
          <Link to="/shop" className="btn btn-dark rounded-0 px-4 py-2 fs-6">
            Browse Products
          </Link>
        </div>
      ) : (
        <Row className="g-4">
          <Col lg={7}>
            <Form onSubmit={handleSubmit} className="border p-3 p-md-4 bg-white">
              <h2 className="h5 fw-semibold mb-3" style={{ fontSize: "18px", lineHeight: "24px" }}>
                Shipping Details
              </h2>

              <Row className="g-3">
                <Col md={6}>
                  <Form.Group controlId="checkoutFullName">
                    <Form.Label className="small fw-medium">Full Name <span className="text-danger">*</span></Form.Label>
                    <Form.Control
                      type="text"
                      name="fullName"
                      required
                      className="rounded-0"
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="checkoutPhone">
                    <Form.Label className="small fw-medium">Phone Number <span className="text-danger">*</span></Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      required
                      className="rounded-0"
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="checkoutEmail">
                    <Form.Label className="small fw-medium">Email <span className="text-danger">*</span></Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      required
                      className="rounded-0"
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="checkoutCity">
                    <Form.Label className="small fw-medium">City <span className="text-danger">*</span></Form.Label>
                    <Form.Control
                      type="text"
                      name="city"
                      required
                      placeholder="Lahore"
                      className="rounded-0"
                    />
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Form.Group controlId="checkoutAddress">
                    <Form.Label className="small fw-medium">Complete Address <span className="text-danger">*</span></Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={2}
                      name="address"
                      required
                      className="rounded-0"
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="checkoutPayment">
                    <Form.Label className="small fw-medium">Payment Method</Form.Label>
                    <Form.Select name="paymentMethod" className="rounded-0">
                      <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="checkoutNotes">
                    <Form.Label className="small fw-medium">Order Notes (Optional)</Form.Label>
                    <Form.Control
                      type="text"
                      name="notes"
                      placeholder="Any delivery instructions"
                      className="rounded-0"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Button
                type="submit"
                className="w-100 mt-4 py-2 rounded-0 border-0 d-flex align-items-center justify-content-center gap-2"
                style={{ backgroundColor: "#171717", fontSize: "14px" }}
              >
                <FaWhatsapp size={18} /> ORDER ON WHATSAPP
              </Button>
            </Form>
          </Col>

          <Col lg={5}>
            <div className="border p-3 p-md-4 bg-light">
              <h2 className="h5 fw-semibold mb-3" style={{ fontSize: "18px", lineHeight: "24px" }}>
                Order Summary
              </h2>

              <div className="d-flex flex-column gap-3 mb-3">
                {cartItems.map((item) => {
                  const unitFinal =
                    item.price - (item.price * (item.discountPercentage || 0)) / 100;
                  return (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="d-flex align-items-center gap-3 pb-2 border-bottom"
                    >
                      <img
                        src={getImageUrl(item.image, API_URL)}
                        alt={item.name}
                        className="object-fit-cover flex-shrink-0 bg-white"
                        style={{ width: "54px", height: "70px" }}
                        loading="lazy"
                      />
                      <div className="flex-grow-1 min-w-0">
                        <p className="mb-0 fw-medium text-truncate" style={{ fontSize: "13px", lineHeight: "1.3" }}>
                          {item.name}
                        </p>
                        <span className="text-secondary" style={{ fontSize: "11px" }}>
                          Size: {item.size} × {item.quantity}
                        </span>
                      </div>
                      <span className="fw-semibold" style={{ fontSize: "13px" }}>
                        Rs. {Math.round(unitFinal * item.quantity).toLocaleString("en-PK")}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="d-flex justify-content-between small mb-1">
                <span className="text-secondary">Subtotal</span>
                <span>Rs. {Math.round(cartSubtotal).toLocaleString("en-PK")}</span>
              </div>

              {cartDiscount > 0 && (
                <div className="d-flex justify-content-between small text-danger mb-1">
                  <span>Discount</span>
                  <span>- Rs. {Math.round(cartDiscount).toLocaleString("en-PK")}</span>
                </div>
              )}

              <div className="d-flex justify-content-between fw-semibold border-top pt-2 mt-2">
                <span>Total</span>
                <span>Rs. {Math.round(cartTotal).toLocaleString("en-PK")}</span>
              </div>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
}
