import React from "react";
import "./ContactInfo.scss";

const contactData = [
  {
    id: 1,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="#2460FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#2460FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>

    ),
    title: "Address",
    lines: ["19 North Road Piscataway,", "NJ 08854"],
  },
  {
    id: 2,
    icon: (
      <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 4H20.5C21.6 4 22.5 4.9 22.5 6V18C22.5 19.1 21.6 20 20.5 20H4.5C3.4 20 2.5 19.1 2.5 18V6C2.5 4.9 3.4 4 4.5 4Z" stroke="#2460FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M22.5 6L12.5 13L2.5 6" stroke="#2460FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>

    ),
    title: "Email",
    lines: ["gamma@sbcglobal.net", "gamma@sbcglobal.net"],
  },
  {
    id: 3,
    icon: (
      <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.4996 16.9201V19.9201C22.5007 20.1986 22.4436 20.4743 22.3321 20.7294C22.2205 20.9846 22.0569 21.2137 21.8516 21.402C21.6464 21.5902 21.4041 21.7336 21.1403 21.8228C20.8765 21.912 20.5969 21.9452 20.3196 21.9201C17.2424 21.5857 14.2866 20.5342 11.6896 18.8501C9.27339 17.3148 7.2249 15.2663 5.68957 12.8501C3.99955 10.2413 2.94781 7.27109 2.61957 4.1801C2.59458 3.90356 2.62744 3.62486 2.71607 3.36172C2.80469 3.09859 2.94714 2.85679 3.13433 2.65172C3.32153 2.44665 3.54937 2.28281 3.80336 2.17062C4.05734 2.05843 4.33191 2.00036 4.60957 2.0001H7.60957C8.09487 1.99532 8.56536 2.16718 8.93333 2.48363C9.3013 2.80008 9.54164 3.23954 9.60957 3.7201C9.73619 4.68016 9.97102 5.62282 10.3096 6.5301C10.4441 6.88802 10.4732 7.27701 10.3935 7.65098C10.3137 8.02494 10.1284 8.36821 9.85957 8.6401L8.58957 9.9101C10.0131 12.4136 12.086 14.4865 14.5896 15.9101L15.8596 14.6401C16.1315 14.3712 16.4747 14.1859 16.8487 14.1062C17.2227 14.0264 17.6116 14.0556 17.9696 14.1901C18.8768 14.5286 19.8195 14.7635 20.7796 14.8901C21.2653 14.9586 21.709 15.2033 22.0261 15.5776C22.3432 15.9519 22.5117 16.4297 22.4996 16.9201Z" stroke="#2460FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>

    ),
    title: "Phone",
    lines: ["(246) 917-5787", "(246) 917-5787"],
  },
  {
    id: 4,
    icon: (
      <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.5 22C18.0228 22 22.5 17.5228 22.5 12C22.5 6.47715 18.0228 2 12.5 2C6.97715 2 2.5 6.47715 2.5 12C2.5 17.5228 6.97715 22 12.5 22Z" stroke="#2460FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M12.5 6V12L16.5 14" stroke="#2460FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>

    ),
    title: "Opening hours",
    lines: ["Mon-Sat: 8 AM – 06 PM", "Sun: day off"],
  },
];

const ContactInfo = () => {
  return (
    <section className="contact-info-c font-albert">
      <div className="container">
        {contactData.map(({ id, icon, title, lines }) => (
          <div key={id} className="info-item">
            <div className="icon">{icon}</div>
            <h3>{title}</h3>
            {lines.map((line, idx) => (
              <p key={idx} className="line">
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContactInfo;
