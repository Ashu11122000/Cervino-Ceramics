import React, { useEffect } from "react";
import BrandStore from "../../Zustand/ApiGet/BrandStore";

export default function BrandsWorked() {
  const { brandList, loading, error, fetchBrands } = BrandStore();

  useEffect(() => {
    fetchBrands();
  }, [fetchBrands]);

  if (loading) return <div>Loading brands...</div>;
  if (error) return <div>Error: {error.message || error.toString()}</div>;

  const fallbackImage = "https://via.placeholder.com/100x60?text=No+Image";

  const BrandData = (brandList).map((item) => ({
    src: item.ImageFile,
    name: item.name,
    link: item.link,
  }));

  const totalList = [...BrandData, ...BrandData, ...BrandData, ...BrandData];

  return (
    <section
      aria-label="Brands we have worked with"
      className="flex flex-col justify-center items-center py-6"
    >
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-10%); }
        }
        .scrolling-wrapper {
          animation: scroll 15s linear infinite;
          display: flex;
          gap: 1.5rem;
          will-change: transform;
          align-items: center; /* vertically center the images */
          white-space: nowrap;
        }
        .scrolling-wrapper:hover {
          animation-play-state: paused;
        }
        .scroll-container::-webkit-scrollbar {
          display: none;
        }
        .scroll-container {
          -ms-overflow-style: none;
          scrollbar-width: none;
          overflow-x: hidden;
          width: 100%;
        }
        a.inline-block {
          display: flex;
          align-items: center; /* vertically center */
          justify-content: center;
          height: 80px; /* fixed height for all links */
          flex-shrink: 0;
        }
        img.brand-logo {
          max-height: 60px;  /* consistent logo height */
          max-width: 120px;
          object-fit: contain;
          user-select: none;
          pointer-events: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          border-radius: 0.375rem; /* rounded corners */
        }
        a.inline-block:hover img.brand-logo {
          transform: scale(1.05);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
        }
      `}</style>

      <h2 className="text-center text-2xl sm:text-3xl font-bold text-[var(--var-red-col)] mb-6 select-none">
        Brands We Have Worked With
      </h2>

      <div className="scroll-container" role="list" tabIndex={0}>
        <div className="scrolling-wrapper" aria-live="polite">
          {totalList.map(({ src, name, link }, index) => (
            <a
              key={index}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
              role="listitem"
              aria-label={`Visit ${name}`}
            >
              <img
                src={src}
                alt={`Logo of ${name}`}
                loading="lazy"
                draggable={false}
                className="brand-logo"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = fallbackImage;
                }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
