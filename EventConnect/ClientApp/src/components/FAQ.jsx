import React, { useState } from "react";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <div className="bg-black text-white py-12 px-4">
      <h2 className="text-3xl mb-6">Frequently Asked Questions</h2>
      <div className="space-y-4">
        <div
          className="border-b border-white cursor-pointer"
          onClick={() => toggleAccordion(0)}
        >
          <div className="py-4 text-xl">What is our service?</div>
          {activeIndex === 0 && (
            <div className="px-4 py-2">
              We provide solutions for your needs.
            </div>
          )}
        </div>

        <div
          className="border-b border-white cursor-pointer"
          onClick={() => toggleAccordion(1)}
        >
          <div className="py-4 text-xl">How do I get started?</div>
          {activeIndex === 1 && (
            <div className="px-4 py-2">
              Simply sign up on our platform and start exploring.
            </div>
          )}
        </div>

        <div className=" cursor-pointer" onClick={() => toggleAccordion(2)}>
          <div className="py-4 text-xl">What are the pricing options?</div>
          {activeIndex === 2 && (
            <div className="px-4 py-2">
              We offer various pricing plans depending on your needs.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
