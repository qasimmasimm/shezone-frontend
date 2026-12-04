
import { useContext } from "react";
import { Offcanvas, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaShoppingBag, FaTrashAlt } from "react-icons/fa";
import { ProductsContext } from "../context/ProductContext";
import { getImageUrl } from "../utils/urlHelpers";

export default function Cart({ show, onHide }) {
  const navigate = useNavigate();
  const {
    API_URL,
    cartItems,
    cartCount,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
  } = useContext(ProductsContext);

  const handleCheckout = () => {
    onHide?.();
    navigate("/checkout");
  };

  return (
    <Offcanvas
      show={show}
      onHide={onHide}
      placement="end"
      style={{ width: "400px", maxWidth: "90vw" }}
    >
      <Offcanvas.Header closeButton className="border-bottom">
        <Offcanvas.Title className="fw-semibold fs-6">
          YOUR SHOPPING BAG {cartCount > 0 ? `(${cartCount})` : ""}
        </Offcanvas.Title>
      </Offcanvas.Header>

      {cartItems.length === 0 ? (
        <Offcanvas.Body className="d-flex flex-column align-items-center justify-content-center text-center">
          <FaShoppingBag size={40} color="#777777" />

          <h6 className="mt-3 fw-semibold fs-6 lh-sm">Your bag is empty</h6>

          <p className="text-secondary small">
            Looks like you haven't added anything to your bag yet.
          </p>

          <Button
            onClick={onHide}
            className="mt-2 px-4 py-2"
            style={{
              backgroundColor: "#171717",
              border: "none",
              borderRadius: "0",
              fontSize: "13px",
            }}
          >
            CONTINUE SHOPPING
          </Button>
        </Offcanvas.Body>
      ) : (
        <Offcanvas.Body className="d-flex flex-column p-0">
          <div className="flex-grow-1 overflow-auto p-3">
            {cartItems.map((item) => {
              const unitDiscounted =
                item.price - (item.price * (item.discountPercentage || 0)) / 100;

              return (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="d-flex gap-3 py-3 border-bottom"
                >
                  <img
                    src={getImageUrl(item.image, API_URL)}
                    alt={item.name}
                    className="object-fit-cover flex-shrink-0 bg-light"
                    style={{ width: "70px", height: "90px" }}
                    loading="lazy"
                  />

                  <div className="flex-grow-1 min-w-0">
                    <div className="d-flex justify-content-between align-items-start gap-2">
                      <p className="mb-1 fw-medium text-truncate" style={{ fontSize: "13px", lineHeight: "1.3" }}>
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.size)}
                        className="btn btn-link p-0 text-secondary"
                        aria-label={`Remove ${item.name}`}
                      >
                        <FaTrashAlt size={13} />
                      </button>
                    </div>

                    <p className="text-secondary mb-1" style={{ fontSize: "11px", lineHeight: "1.3" }}>
                      Size: {item.size}
                    </p>

                    <div className="d-flex align-items-center gap-2 mb-2">
                      <span className="fw-semibold" style={{ fontSize: "13px" }}>
                        Rs. {Math.round(unitDiscounted).toLocaleString("en-PK")}
                      </span>
                      {item.discountPercentage > 0 && (
                        <span className="text-secondary text-decoration-line-through" style={{ fontSize: "11px" }}>
                          Rs. {item.price.toLocaleString("en-PK")}
                        </span>
                      )}
                    </div>

                    <div className="d-inline-flex align-items-center border">
                      <button
                        type="button"
                        className="btn btn-sm border-0 px-2 py-0"
                        onClick={() =>
                          updateCartQuantity(
                            item.productId,
                            item.size,
                            item.quantity - 1,
                          )
                        }
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="px-2 small">{item.quantity}</span>
                      <button
                        type="button"
                        className="btn btn-sm border-0 px-2 py-0"
                        onClick={() =>
                          updateCartQuantity(
                            item.productId,
                            item.size,
                            item.quantity + 1,
                          )
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-top p-3 bg-light">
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

            <div className="d-flex justify-content-between fw-semibold border-top pt-2 mt-2 mb-3">
              <span>Total</span>
              <span>Rs. {Math.round(cartTotal).toLocaleString("en-PK")}</span>
            </div>

            <Button
              type="button"
              onClick={handleCheckout}
              className="w-100 py-2 rounded-0 border-0"
              style={{ backgroundColor: "#171717", fontSize: "13px", letterSpacing: "0.5px" }}
            >
              PROCEED TO CHECKOUT
            </Button>
          </div>
        </Offcanvas.Body>
      )}
    </Offcanvas>
  );
}
