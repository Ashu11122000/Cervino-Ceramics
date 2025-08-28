import React, { useEffect } from "react";
import CountUp from "react-countup";
import { FaPlus } from "react-icons/fa";
import AchievementStore from "../../Zustand/ApiGet/AchievmentStore";

export default function Hero() {
  const { loading, error, achievements, fetchAchi } = AchievementStore();

  useEffect(() => {
    fetchAchi();
  }, [fetchAchi]);

  // Prepare statistics from achievements data
  const wel = [
    { value: Number(achievements[0]?.projects) || 0, label: "Projects" },
    { value: Number(achievements[0]?.variants) || 0, label: "Variants" },
    { value: Number(achievements[0]?.years) || 0, label: "Years" },
    { value: Number(achievements[0]?.countries) || 0, label: "Countries" },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section
        className="relative h-[86vh] w-full flex items-center justify-center text-white text-center px-4 overflow-hidden"
        aria-label="Hero banner with brick building video background"
      >
        {/* Background Video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          src="https://res.cloudinary.com/dy6a2ncau/video/upload/v1748407731/97897-649761128_large_uplm5z.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black opacity-60 z-10" />

        {/* Hero Text */}
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight z-20">
          Building the world <br /> Brick by Brick.
        </h1>
      </section>

      {/* Statistics Section */}
      <section
        className="bg-[var(--var-red-col)] text-white px-4 py-6"
        aria-label="Company statistics"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-4 sm:grid-cols-4 gap-y-4 text-center">
          {loading ? (
            <p className="col-span-4 text-center text-sm sm:text-base">
              Loading achievements...
            </p>
          ) : error ? (
            <p className="col-span-4 text-center text-red-200 text-sm sm:text-base">
              Failed to load data: {error}
            </p>
          ) : (
            wel.map((item, index) => (
              <article
                key={`${item.label}-${index}`}
                className="flex flex-col items-center"
                aria-label={`${item.value} ${item.label}`}
              >
                <span className="text-lg sm:text-3xl font-extrabold flex items-center gap-1">
                  <CountUp start={0} end={item.value} duration={3.5} />
                  <FaPlus className="text-xs" />
                </span>
                <span className="text-xs sm:text-sm mt-1">{item.label}</span>
              </article>
            ))
          )}
        </div>
      </section>

      {/* Welcome Section */}
      <section
        className="relative px-4 mt-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-6 sm:gap-10"
        aria-labelledby="welcome-heading"
      >
        {/* Image */}
        <div className="w-full sm:w-1/2 flex justify-center">
          <img
            src="https://res.cloudinary.com/dy6a2ncau/image/upload/v1748258320/WhatsApp_Image_2025-05-26_at_4.48.11_PM_uicgrp.jpg"
            alt="Cervino Ceramics"
            className="h-72 sm:h-96 w-auto rounded-sm object-cover"
          />
        </div>

        {/* Text */}
        <div className="w-full sm:w-1/2 relative z-10 text-center sm:text-left">
          <header className="mb-4 text-[var(--var-red-col)]">
            <h2
              id="welcome-heading"
              className="text-2xl sm:text-4xl font-bold leading-snug"
            >
              Welcome to Cervino Ceramix!
            </h2>
          </header>
          <p className="text-sm sm:text-lg font-light text-justify sm:text-left max-w-lg mx-auto sm:mx-0">
            Cervino Ceramix has led the way in India's brick manufacturing
            industry. Starting small with handcrafted bricks and then embracing
            advanced European technology, we've evolved into a reliable brand
            known for superior unglazed ceramic tiles, cladding tiles, brick
            pavers, and hollow bricks.
          </p>
        </div>
      </section>
    </main>
  );
}
