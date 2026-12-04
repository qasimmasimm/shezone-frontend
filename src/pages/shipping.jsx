import React from "react";
import {Link} from 'react-router-dom'

export default function Shipping() {
  return (
    <main className="container-fluid min-vh-100 bg-white text-dark d-flex justify-content-center align-items-start py-5">
      <div className="row justify-content-center w-100">
        <section className="col-12 col-md-9 col-lg-7 col-xl-6 col-xxl-5 px-4 px-md-3">
          <header className="mb-4">
            <h1 className="fs-2 fw-normal mb-3">Shipping Policy</h1>

            <p className="small text-secondary lh-base mb-0">
              At ELYNOR, we aim to provide a safe, secure, and reliable shipping
              experience. Every order is handled with care to ensure your
              products reach you safely.
            </p>
          </header>

          <div className="d-flex flex-column gap-4">
            <article>
              <h2 className="fs-6 fw-semibold mb-2">1. Secure Shipping</h2>

              <p className="small text-secondary lh-base mb-0">
                We take care to package your order properly and arrange secure
                shipping so your products can reach you in good condition.
              </p>
            </article>

            <article>
              <h2 className="fs-6 fw-semibold mb-2">2. Order Confirmation</h2>

              <p className="small text-secondary lh-base mb-0">
                Before shipping your order, our team will contact you to confirm
                your order details and delivery information. Your order will be
                processed for shipping after confirmation.
              </p>
            </article>

            <article>
              <h2 className="fs-6 fw-semibold mb-2">3. Delivery</h2>

              <p className="small text-secondary lh-base mb-0">
                Delivery time may vary depending on your location and courier
                service. We will do our best to ensure your order reaches you as
                smoothly as possible.
              </p>
            </article>

            <article>
              <h2 className="fs-6 fw-semibold mb-2">
                4. Returns & Shipping Issues
              </h2>

              <p className="small text-secondary lh-base mb-0">
                If you experience any issue with your order, delivery, or wish
                to discuss a return, please contact our support team. We will do
                our best to assist you.
              </p>
            </article>

            <article>
              <h2 className="fs-6 fw-semibold mb-2">5. Contact Us</h2>

              <p className="small text-secondary lh-base mb-3">
                For shipping questions, order updates, returns, or any other
                assistance, feel free to reach us through the following contact
                details.
              </p>

              <div className="small text-secondary">
                <p className="mb-2">
                  Email:
                  <br />
                  <a
                    href="mailto:amaltahir404@gmail.com"
                    className="text-dark text-decoration-none"
                  >
                    amaltahir404@gmail.com
                  </a>
                </p>

                <p className="mb-0">
                  WhatsApp / Phone:
                  <br />
                  <a
                    href="https://wa.me/923139576383"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark text-decoration-none"
                  >
                    +92 313 9576383
                  </a>
                </p>
              </div>
            </article>
          </div>

          <div className="mt-4 pt-3 border-top">
            <p className="small text-secondary lh-base mb-0">
              Thank you for choosing ELYNOR. We appreciate your trust and look
              forward to delivering a great shopping experience.
            </p>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <Link to="/" className="small text-secondary text-decoration-none">
              ← Back to Home
            </Link>

            <span className="small fw-medium text-dark">ELYNOR</span>
          </div>
        </section>
      </div>
    </main>
  );
}
