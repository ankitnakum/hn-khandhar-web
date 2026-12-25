import React, { useState } from "react";

export default function FaqAccordion({ title, items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-area bg-sky hn-faq-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="section-title text-center mb-4">
              <h2 className="title">{title}</h2>
            </div>
          </div>
        </div>

        <div className="accordion attax-accordion style-2">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div className="accordion-item" key={item.q}>
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    {item.q}
                  </button>
                </h2>
                <div className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}>
                  <div className="accordion-body">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
