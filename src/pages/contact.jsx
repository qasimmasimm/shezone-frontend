import { TbBrandInstagram } from "react-icons/tb";
import { FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const phone = "923334483175";

  return (
    <main className="bg-white text-dark">
      <div className="container py-5">
        <div className="mx-auto">
          <div className="mb-5">
            <p className="small text-uppercase text-secondary mb-2 var(--font-body)">
              She Zone / Get in touch
            </p>
            <h1
              className="fw-normal mb-3 var(--font-heading)"
            >
              We'd love to hear from you.
            </h1>

            <p
              className="text-secondary lh-lg small mb-0 var(--font-body)"
              style={{ maxWidth: "600px" }}
            >
              Whether you have a question about an order, need help choosing the
              right size, or simply want to know more about our collections,
              we're here to help. Get in touch with our team through any of the
              official channels below.
            </p>
          </div>

          <hr className="mb-5 var(--font-body)" />
          <div className="row g-5 mb-5">
            <div className="col-12 col-md-6 var(--font-body)">
              <p className="small text-uppercase text-secondary mb-3">
                Customer Support
              </p>

              <h2
                className="fw-normal mb-3 var(--font-heading)"
                style={{
                  fontSize: "1.4rem",
                }}
              >
                Let's talk.
              </h2>

              <p className="small text-secondary lh-lg mb-4 var(--font-body)">
                Our team is available to assist you with product enquiries,
                orders, exchanges, and general questions.
              </p>

              <div className="mb-4 var(--font-body)">
                <p className="small text-secondary mb-1">WhatsApp / Orders</p>
                <a
                  href={`https://wa.me/${phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark text-decoration-none d-inline-flex align-items-center"
                >
                  <span className="fw-medium">+92 333 4483175</span>
                  <span className="small text-secondary ms-2">
                    Chat on WhatsApp ↗
                  </span>
                </a>
              </div>

              <div>
                <p className="small text-secondary mb-1">Customer Support</p>
                <a
                  href={`https://wa.me/${phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark text-decoration-none d-inline-flex align-items-center"
                >
                  <span className="fw-medium">+92 321 5483175</span>
                  <span className="small text-secondary ms-2">
                    Chat on WhatsApp ↗
                  </span>
                </a>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <p className="small text-uppercase text-secondary mb-3">
                Stay Connected
              </p>

              <h2
                className="fw-normal mb-3 var(--font-heading)"
                style={{
                  fontSize: "1.4rem",
                }}
              >
                Follow our journey.
              </h2>

              <p className="small text-secondary lh-lg mb-4 var(--font-body)">
                Discover our latest collections, explore new arrivals, and stay
                connected with everything happening at <span className="text-semibold">She Zone</span>.
              </p>

              <div className="d-flex flex-column gap-3">
                <a
                  href="https://www.instagram.com//"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-flex align-items-center gap-3 text-dark text-decoration-none"
                >
                  <TbBrandInstagram size={25}/>
                  <span className="small">Instagram ↗</span>
                </a>

                <a
                  href={`https://wa.me/${phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-flex align-items-center gap-3 text-dark text-decoration-none"
                >
                 <FaWhatsapp size={25}/>
                  <span className="small">WhatsApp ↗</span>
                </a>
              </div>
            </div>
          </div>

          <hr className="opacity-25 mb-5" />

          <div className="text-center py-3">
            <p className="small text-uppercase text-secondary mb-2">
              A note from She Zone
            </p>

            <p
              className="mx-auto text-secondary small lh-lg mb-0"
              style={{ maxWidth: "550px" }}
            >
              Every piece in our collection is crafted with attention to detail
              and a commitment to quality. Thank you for making She Zone a part
              of your wardrobe.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
