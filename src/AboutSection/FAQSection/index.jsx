import React, { useState } from "react";
import "./Faq.scss";

const faqs = [
  {
    question: "Turpis elementum elit non leo auguesodales vel blandit",
    answer:
      "Potenti proin a ipsum curabitur in bibendum proin dolor. Id tellus quis libero accumsan ac tempus in. Cursus iaculis risus feugiat at sed nibh dui erat. Odio pulvinar tristique sapien ac vulputate curabitur habitant enim. Nec at nibh tortor integer suspendisse. Libero fringilla lorem dolor quam.",
  },
  {
    question: "Cras sodales vel blandit cras diam velit ed eget adipiscing",
    answer:
      "Aenean sed sapien euismod, gravida neque sit amet, tempor nisl. Integer congue metus vel orci blandit, a imperdiet lectus placerat.",
  },
  {
    question: "Vitae in gravida felis in porttitor imperdiet ut",
    answer:
      "Ut sed tellus vulputate, vestibulum nisi ac, cursus lorem. Integer in facilisis nisi.",
  },
  {
    question: "Elit purus suscipit ullamcorper adipiscing dictum egestas",
    answer:
      "Vivamus efficitur justo non justo porttitor, vel efficitur sapien tincidunt. In ut velit at nisi tincidunt aliquet.",
  },
  {
    question: "Ac faucibus neque habitasse praesent scelerisque fusce amet",
    answer:
      "Suspendisse sit amet augue eget sapien laoreet volutpat a eget neque. Fusce non odio at tortor convallis cursus.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section font-albert">
      <div className="container faq">
        <p className="section-tag">BUSINESS CONSULTING</p>
        <h2 className="section-title">Frequently asked question</h2>

        <div className="faq-box">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
              key={index}
            >
              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <span className="icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </div>

              {activeIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
