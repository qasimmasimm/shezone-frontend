import React from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "When you interact with She Zone, we may collect personal information that you voluntarily provide, including your full name, email address, phone number, billing address, shipping address, account credentials, order details, preferences, product interests, communication history, and customer service requests. This information is used to provide our services and process your purchases. Some information may be required to complete an order.",
  },
  {
    title: "2. Automatically Collected Information",
    content:
      "When you visit our website, certain technical information may be collected automatically through cookies, server logs, and similar technologies. This may include your IP address, browser type, device information, operating system, approximate location, pages visited, referring websites, browsing activity, and time spent on pages. We use this information to understand website usage, improve performance, maintain security, and enhance your shopping experience.",
  },
  {
    title: "3. How We Use Your Information",
    content:
      "She Zone may use collected information to process and fulfill orders, arrange deliveries, respond to inquiries, provide order updates, handle returns and exchanges, improve our products, maintain our website, prevent fraudulent activity, and provide customer support. We may also use information to understand customer preferences, personalize your shopping experience, analyze website performance, and improve our services.",
  },
{
  title: "4. Orders, Payments, and Transactions",
  content:
    "She Zone offers Cash on Delivery (COD) and advance payments through JazzCash, Easypaisa, or bank transfer. Our team may contact customers via WhatsApp, with their permission, to share payment details and confirm transactions. Customers may share payment receipts or transaction references for order verification. We use this information only to process orders, confirm payments, and arrange deliveries."
},
  {
    title: "5. Cookies and Similar Technologies",
    content:
      "Our website may use cookies, pixels, local storage, and similar technologies to improve functionality and enhance your experience. These technologies may remember preferences, maintain shopping cart information, recognize returning visitors, understand website traffic, and improve navigation. You may manage or disable certain cookies through your browser settings. Disabling essential cookies may affect some website functions. Where required by law, we will obtain appropriate consent before using non-essential cookies.",
  },
  {
    title: "6. Sharing of Personal Information",
    content:
      "We may share necessary information with trusted service providers who help operate our business. These may include payment processors, delivery and logistics companies, website hosting providers, analytics services, technology providers, and customer support platforms. Such parties should only access information necessary to perform their services. We may also disclose information when required by law or when reasonably necessary to protect the rights, safety, property, and security of She Zone, our customers, or others.",
  },
{
  title: "7. Marketing and Promotional Communications",
  content:
    "She Zone may occasionally contact customers through WhatsApp or phone, with their permission, to share product updates, new collections, and special offers. Customers can opt out of promotional messages at any time. We may still send necessary order confirmations, payment updates, and delivery notifications."
},
  {
    title: "8. Data Security and Protection",
    content:
      "We take reasonable technical, organizational, and administrative measures to protect personal information against unauthorized access, misuse, alteration, disclosure, destruction, and loss. These measures may include secure connections, access restrictions, authentication procedures, and appropriate data handling practices. However, no method of electronic transmission or information storage is completely secure, and we cannot guarantee absolute security.",
  },
  {
    title: "9. Data Retention",
    content:
      "We retain personal information for as long as reasonably necessary to fulfill the purposes described in this policy, provide services, complete transactions, resolve disputes, and comply with legal, accounting, and regulatory obligations. When information is no longer required, we will take reasonable steps to delete it, anonymize it, or securely dispose of it, subject to applicable requirements.",
  },
  {
    title: "10. Your Privacy Rights",
    content:
      "Depending on your location and applicable data protection laws, you may have the right to request access to your personal information, correct inaccurate information, request deletion, withdraw consent, object to certain processing activities, or request a copy of certain information in a portable format. These rights are subject to applicable legal conditions and exceptions. You may contact us to make a privacy-related request. We may need to verify your identity before processing it.",
  },
  {
    title: "11. Third-Party Websites and Services",
    content:
      "Our website may include links to WhatsApp, email (mailto), Instagram, and other third-party services. These services operate independently and have their own privacy policies and data practices. She Zone is not responsible for how these platforms collect, use, or protect your personal information. We recommend reviewing their privacy policies before sharing personal information with them."
  },
  {
    title: "12. Children's Privacy",
    content:
      "She Zone does not knowingly collect personal information from children where such collection is prohibited by applicable law. If we become aware that personal information has been collected from a child in circumstances where parental or guardian consent is required, we will take reasonable steps to investigate and address the situation, including deleting the information where appropriate.",
  },
  {
    title: "13. Changes to This Privacy Policy",
    content:
      "She Zone may update or modify this Privacy Policy from time to time to reflect changes in our business operations, website functionality, service providers, legal obligations, or privacy practices. Updated versions will be published on this page with a revised Last Updated date. We encourage you to review this page periodically.",
  },
  {
    title: "16. Contact Us",
    content:
      "If you have questions, concerns, requests, or complaints regarding this Privacy Policy or the way She Zone handles your personal information, you can contact our team using the email address or phone number provided below. We will make reasonable efforts to review and respond to privacy-related requests.",
  },
];

export default function Privacy() {
  return (
    <main className="container-fluid min-vh-100 bg-white text-dark d-flex justify-content-center align-items-start py-5">
      <div className="row justify-content-center w-100">
        <section className="col-12 col-md-9 col-lg-7 col-xl-6 col-xxl-5 px-4 px-md-3">
          <header className="mb-4">
            <h1 className="fs-2 fw-normal mb-3">Privacy Policy</h1>

            <p className="small text-secondary lh-base mb-3">She Zone
              At She Zone, your privacy is important to us. We believe trust is an
              essential part of every relationship between a brand and its
              customers. This Privacy Policy explains how we collect, use,
              store, process, and protect your personal information when you
              visit our website, browse our collections, place an order, or
              communicate with our team. We are committed to handling your
              information responsibly and in accordance with applicable privacy
              and data protection laws.
            </p>

            <p className="text-secondary small mb-0">
              Last Updated: November 13, 2026
            </p>
          </header>

          <div className="d-flex flex-column gap-3">
            {sections.map((section, index) => (
              <article key={index}>
                <h2 className="fs-6 fw-semibold mb-2">{section.title}</h2>

                <p className="small text-secondary lh-base mb-0">
                  {section.content}
                </p>

                {index === 15 && (
                  <div className="mt-3">
                    <p className="small text-secondary mb-2">
                      Email:
                      <br />
                      <a
                        href="mailto:amaltahir404@gmail.com"
                        className="text-dark text-decoration-none"
                      >
                        amaltahir404@gmail.com
                      </a>
                    </p>

                    <p className="small text-secondary mb-0">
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
                )}
              </article>
            ))}
          </div>

          <div className="mt-4 pt-3 border-top">
            <p className="small text-secondary lh-base mb-0">
              At She Zone, we value your trust and remain committed to creating a
              secure, transparent, and reliable shopping experience. Protecting
              your personal information remains an important part of our
              commitment to you.
            </p>
          </div>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <Link to="/" className="small text-secondary text-decoration-none">
              ← Back to Home
            </Link>

            <span className="small fw-medium text-dark">She Zone</span>
          </div>
        </section>
      </div>
    </main>
  );
}
