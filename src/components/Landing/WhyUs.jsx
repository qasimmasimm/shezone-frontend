
import { Link } from "react-router-dom";
import { FaTruck, FaStore, FaCircleQuestion } from "react-icons/fa6";

export default function WhyUS() {
  const mapLink =
    "https://www.google.com/maps/place/She+Zone+Boutique+shop+no+6+Crystal+Plaza+Model+Town+Link+Road+Lahore/@31.4678566,74.314048,17z/data=!3m1!4b1!4m6!3m5!1s0x391907fcfc12ce29:0x7fd7ff2a85ddab3c!8m2!3d31.4678521!4d74.3166229!16s%2Fg%2F11zd7zznyg!5m1!1e2?entry=ttu";

  return (
    <section
      className="why-us-section py-3 border-top border-bottom"
      aria-label="Customer services and store information"
    >
      <div className="container">
        <div className="row align-items-center g-3">
          <div className="col-12 col-md-4">
            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gap-2 gap-md-3 p-2">
              <div className="why-us-icon d-flex align-items-center justify-content-center">
                <FaTruck size={23} />
              </div>
              <div>
                <h3 className="why-us-heading mb-1">
                  <Link to="/shipping-policy">SHIPPING CHARGES</Link>
                </h3>
                <p className="why-us-text mb-0">View our delivery charges.</p>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="d-block text-decoration-none"
            >
              <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gap-2 gap-md-3 p-2">
                <div className="why-us-icon d-flex align-items-center justify-content-center">
                  <FaStore size={23} />
                </div>
                <div>
                  <h3 className="why-us-heading mb-1">FIND OUR STORE</h3>
                  <p className="why-us-text mb-0">
                    Visit us at Model Town, Lahore.
                  </p>
                </div>
              </div>
            </a>
          </div>

          <div className="col-12 col-md-4">
            <div className="d-flex flex-column flex-md-row align-items-center text-center text-md-start gap-2 gap-md-3 p-2">
              <div className="why-us-icon d-flex align-items-center justify-content-center">
                <FaCircleQuestion size={23} />
              </div>
              <div>
                <h3 className="why-us-heading mb-1">
                  <Link to="/faqs">FAQs</Link>
                </h3>
                <p className="why-us-text mb-0">Answers to common questions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
