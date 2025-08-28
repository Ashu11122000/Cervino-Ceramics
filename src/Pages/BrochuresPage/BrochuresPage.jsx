import React, { useEffect } from "react";
import BrochuresCard from "../../Components/Cards/BrochuresCard";
import { Helmet } from "react-helmet";
import Paragraph from "../../Components/Single Component/Paragraph";
import BrochureStore from "../../Zustand/ApiGet/BrochureStore";

export default function BrochuresPage() {
  const { loading, error, brochureList, fetchBrochure } = BrochureStore();

  useEffect(() => {
    fetchBrochure();
  }, [fetchBrochure]);
  console.log(brochureList)

  const brochureData = brochureList || [];

  return (
    <>
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Company Brochures | View & Download</title>
        <meta
          name="description"
          content="Explore and download our latest company brochures including annual reports, pitch decks, product catalogs, and more."
        />
        <meta
          name="keywords"
          content="company brochures, annual report, pitch deck, product catalog, company profile"
        />
      </Helmet>

      <main>
        {/* Hero Section */}
        <header
          className="relative w-full h-[60dvh] flex items-center justify-center text-center"
          style={{
            backgroundImage: `url('https://res.cloudinary.com/dy6a2ncau/image/upload/v1750052272/brochure_ux0t3n.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
          <h1 className="relative text-4xl md:text-5xl font-extrabold text-white">
            Brochures
          </h1>
        </header>

        <Paragraph
          title={"Build with Elegance. Create with Strength."}
          desc1={
            "Cervino Ceramix Pvt Ltd excels as India's premier maker of unglazed ceramic products, including cladding tiles, brick pavers, and hollow bricks. Since 1972, we've evolved from hand-made methods to embrace advanced European technology for machine-made bricks."
          }
          desc2={
            "Cervino Ceramix is ISO 9001:2015 certified and ensuring advanced machine-made bricks and tiles. We consistently deliver top-tier construction materials by implementing a structured method and various tests of raw materials."
          }
        />

        {/* Loading / Error */}
        {loading && (
          <p className="text-center text-lg text-gray-500">Loading brochures...</p>
        )}
        {error && (
          <p className="text-center text-red-500">Failed to load brochures.</p>
        )}

        {/* Brochure Grid */}
        {!loading && !error && (
          <section className="px-4 py-4 max-w-full mx-auto">
            <h2 className="text-2xl font-bold text-center mb-6 text-[var(--var-red-col)]">
              Browse Our Latest Brochures
            </h2>
            {brochureData.length === 0 ? (
              <p className="text-center text-gray-500">No brochures available.</p>
            ) : (
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {brochureData.map((item, index) => (
                  <article key={index}>
                    <BrochuresCard
                      image={item.BrochuresImage}
                      text={item.title}
                    />
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </>
  );
}
