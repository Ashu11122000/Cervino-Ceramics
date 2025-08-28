import React, { useState, useRef, useEffect } from "react";
import { FaCaretUp, FaCaretDown } from "react-icons/fa";

export default function Accordion() {
  const accData = [
    {
      question:"How to Manufacture Clay Bricks ?",
      answer:
        "The process of making clay bricks involves taking and getting clay ready, shaping it, removing water by drying, and baking in kilns at high heat (900°C–1,100°C). Once cooled, the bricks are inspected and assessed for how strong they are, how long they will last, and general quality.",
    },
    {
      question: "What types of bricks are you manufacturing ?",
      answer:
        "We are manufacturing a diverse selection of top-tier bricks. This includes hollow, solid clay, facing, and perforated bricks, as well as clay pavers. Each variant is crafted to fulfill particular requirements related to structure, appearance, and thermal performance in contemporary building projects.",
    },
    {
      question: "What are the advantages of clay bricks compared to concrete bricks? ",
      answer:
      <ul className="flex flex-col gap-2">
        <li>Below are the differences between clay bricks vs concrete bricks:-</li>
        <li>Durability - Clay bricks are more durable</li>
        <li>Climate - Clay bricks are better for the climate.</li>
        <li>Aesthetics - Clay bricks often look nicer.</li>
        <li>Sustainability - Clay bricks are made from more natural components, which makes them suitable for reuse"</li>
      </ul>
    },
    {
      question: "Are you offering custom sizes or finishes ?",
      answer:
        "We provide custom sizes, shapes, and finishes to accommodate particular project needs. Should you require a specific dimension, texture, or color, our team is ready to collaborate and create customized solutions that address both practical and visual needs.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <>
      <section
        className="accordion-container w-full max-h-[380px] sm:w-4/5 md:w-3/4 lg:w-2/3 xl:w-full mx-auto overflow-y-auto"
        aria-label="Frequently Asked Questions"
      >
        {accData.map((item, index) => (
          <AccordionItem
            key={index}
            item={item}
            isActive={activeIndex === index}
            onClick={() => toggleAccordion(index)}
            index={index}
          />
        ))}
      </section>

      <style>{`
        /* Hide scrollbar for Chrome, Safari and Opera */
        .accordion-container::-webkit-scrollbar {
          display: none;
        }
        /* Hide scrollbar for IE, Edge and Firefox */
        .accordion-container {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>
    </>
  );
}

function AccordionItem({ item, isActive, onClick, index }) {
  const contentRef = useRef(null);
  const contentId = `accordion-content-${index}`;
  const buttonId = `accordion-button-${index}`;

  useEffect(() => {
    if (isActive && contentRef.current) {
      contentRef.current.style.maxHeight =
        contentRef.current.scrollHeight + 20 + "px"; // padding accounted
    } else if (contentRef.current) {
      contentRef.current.style.maxHeight = "0px";
    }
  }, [isActive]);

  return (
    <article
      className="border border-[var(--var-red-col)] rounded-lg mb-5 shadow-lg bg-white transition-shadow duration-300 hover:shadow-[0_4px_15px_rgba(231,55,68,0.3)]"
    >
      <header>
        <h3>
          <button
            id={buttonId}
            aria-expanded={isActive}
            aria-controls={contentId}
            onClick={onClick}
            className="w-full flex justify-between items-center p-5 text-left focus:outline-none text-lg font-semibold text-gray-900 gap-4"
            style={{ color: "var(--var-red-col)" }}
          >
            <span>{item.question}</span>
            {isActive ? (
              <FaCaretUp className="text-2xl" />
            ) : (
              <FaCaretDown className="text-2xl" />
            )}
          </button>
        </h3>
      </header>
      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        ref={contentRef}
        className="overflow-hidden transition-all duration-300 ease-in-out px-6 text-base text-gray-700 bg-[rgba(231,55,68,0.05)]"
        style={{ maxHeight: "0px" }}
      >
        <span className="py-5 whitespace-pre-line">{item.answer}</span>
      </div>
    </article>
  );
}
