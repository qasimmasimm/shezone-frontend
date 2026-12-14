
import React from "react";
import { Accordion, Container } from "react-bootstrap";

const faqData = [
  {
    question: "How can I place an order?",
    answer:
      "Browse our collections, select your favourite outfit, choose the available size, and add it to your cart. Proceed to checkout and provide your delivery details to place your order.",
  },
  {
    question: "How do I know if my order is confirmed?",
    answer:
      "Once your order is successfully placed, you will receive an order confirmation through the contact details provided during checkout.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery times may vary depending on your location and product availability. For more information about your delivery, please contact our customer support.",
  },
  {
    question: "How can I track my order?",
    answer:
      "For updates regarding your order status and delivery, please contact our customer support with your order details.",
  },
  {
    question: "How do I choose the right size?",
    answer:
      "You can refer to the size guide available on the product page to find the best fit. If you need further assistance, please contact our customer support.",
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "Available payment methods are displayed during checkout. If you have any questions regarding payments, please contact our customer support.",
  },
];

export default function FAQ() {
  return (
    <main className="faq-page ">
      <section className="landing-section faq-section my-5">
        <Container>
          <div className="faq-content">
            <Accordion className="faq-accordion" alwaysOpen>
              {faqData.map((item, index) => (
                <Accordion.Item
                  eventKey={String(index)}
                  key={item.question}
                >
                  <Accordion.Header>
                    {item.question}
                  </Accordion.Header>

                  <Accordion.Body>
                    {item.answer}
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        </Container>
      </section>
    </main>
  );
}
