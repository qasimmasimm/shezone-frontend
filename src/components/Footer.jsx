import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className=" text-white pt-5 pb-3 overflow-hidden"
      style={{ backgroundColor: "#171717" }}
    >
      <div className="container-fluid px-4">
        <div className="row g-5 py-4 px-lg-4">
          <div className="col-12 col-sm-6 col-lg-3">
            <h6
              className="text-uppercase fw-semibold text-white lh-sm mb-4"
              style={{ fontSize: "12px", letterSpacing: "2px" }}
            >
              Customer Care
            </h6>
            <p className="text-secondary small lh-lg mb-4 pe-lg-4">
              Need assistance with your shopping experience? We're here to help
              you with your questions and queries.
            </p>
            <Link
              to="/contact-us"
              className="text-white text-decoration-none small"
            >
              Get in touch →
            </Link>
          </div>
          <div className="col-6 col-sm-6 col-lg-3">
            <h6
              className="text-uppercase fw-semibold text-white lh-sm mb-4"
              style={{ fontSize: "12px", letterSpacing: "2px" }}
            >
              Help
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              <li>
                <Link
                  to="/faqs"
                  className="text-secondary text-decoration-none small"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-secondary text-decoration-none small"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/return-policy"
                  className="text-secondary text-decoration-none small"
                >
                  Return Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping-policy"
                  className="text-secondary text-decoration-none small"
                >
                  Shipping Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-sm-6 col-lg-3">
            <h6
              className="text-uppercase fw-semibold text-white lh-sm mb-4"
              style={{ fontSize: "12px", letterSpacing: "2px" }}
            >
              More From She Zone
            </h6>

            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              <li>
                <Link
                  to="/about-us"
                  className="text-secondary text-decoration-none small"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact-us"
                  className="text-secondary text-decoration-none small"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <h6
              className="text-uppercase fw-semibold text-white lh-sm mb-4"
              style={{ fontSize: "12px", letterSpacing: "2px" }}
            >
              Follow Us
            </h6>

            <div className="d-flex align-items-center gap-4 mb-4">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram size={23} color="#E4405F" />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF size={22} color="#1877F2" />
              </a>

              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
              >
                <FaTiktok size={22} color="#fff" />
              </a>
            </div>
            <p className="text-secondary small lh-lg mb-0">
              Follow us for new arrivals, latest collections and updates.
            </p>
          </div>
        </div>
        <hr className="border-secondary opacity-50 my-3" />
        <div className="d-flex align-items-center justify-content-center w-100 my-4 my-lg-2 gap-2 gap-lg-3 text-nowrap">
          <span
            className="text-white"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(3.5rem, 13vw, 14rem)",
              fontWeight: 300,
              lineHeight: 1,
            }}
          >
            She
          </span>
          <img
            src="/images/foort.png"
            alt="She Zone Logo"
            className="img-fluid flex-shrink-0"
            style={{
              width: "clamp(65px, 16vw, 270px)",
              height: "auto",
              objectFit: "contain",
            }}
          />
          <span
            className="text-white"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(3.5rem, 13vw, 14rem)",
              fontWeight: 300,
              lineHeight: 1,
            }}
          >
            Zone
          </span>
        </div>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 pt-3">
          <p className="text-secondary small mb-0">
            &copy;{new Date().getFullYear()} SHE ZONE. All Rights Reserved.
          </p>

          <p className="text-secondary small mb-0 ">
            Designed & Developed by{" "}
            <Link
              to="https://oak-bytes.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              <b className="text-white text-decoration-underline">
                {" "}
                Oak and Bytes
              </b>
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
