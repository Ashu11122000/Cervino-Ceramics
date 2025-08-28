import React, { useState, useEffect, useRef } from "react";
import ClientReviewCard from "../Cards/ClientReviewCard";
import { GrLinkPrevious, GrLinkNext } from "react-icons/gr";
import { GoDotFill } from "react-icons/go";
import ReviewStore from "../../Zustand/ApiGet/ReviewStore";

export default function ReviewCarousel() {
    const { reviewUser, fetchReviews, loading, error } = ReviewStore();

    const containerRef = useRef(null);
    const [cardsPerPage, setCardsPerPage] = useState(1);
    const [currentPage, setCurrentPage] = useState(0);
    const Reviewdata = (reviewUser)

    const totalPages = Math.ceil(reviewUser.length / cardsPerPage);

    useEffect(() => {
        fetchReviews();
    }, []);

    useEffect(() => {
        const updateCardsPerPage = () => {
            const width = window.innerWidth;
            if (width < 640) setCardsPerPage(1);
            else if (width < 768) setCardsPerPage(2);
            else if (width < 1024) setCardsPerPage(3);
            else setCardsPerPage(4);
        };

        updateCardsPerPage();
        window.addEventListener("resize", updateCardsPerPage);
        return () => window.removeEventListener("resize", updateCardsPerPage);
    }, []);

    const handleScroll = () => {
        if (!containerRef.current) return;
        const scrollLeft = containerRef.current.scrollLeft;
        const containerWidth = containerRef.current.clientWidth;
        const newPage = Math.round(scrollLeft / containerWidth);
        setCurrentPage(newPage);
    };

    const scrollToPage = (pageIndex) => {
        if (!containerRef.current) return;
        const containerWidth = containerRef.current.clientWidth;
        containerRef.current.scrollTo({
            left: pageIndex * containerWidth,
            behavior: "smooth",
        });
        setCurrentPage(pageIndex);
    };

    const handlePrevious = () => {
        const prevPage = currentPage === 0 ? totalPages - 1 : currentPage - 1;
        scrollToPage(prevPage);
    };

    const handleNext = () => {
        const nextPage = currentPage === totalPages - 1 ? 0 : currentPage + 1;
        scrollToPage(nextPage);
    };

    // Optional: Auto-scroll with pause on hover
    /*
    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 7000);
        return () => clearInterval(interval);
    }, [currentPage]);
    */

    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === "ArrowRight") handleNext();
            if (e.key === "ArrowLeft") handlePrevious();
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [currentPage]);

    if (loading) return <p className="text-center py-4">Loading reviews...</p>;
    if (error) return <p className="text-center py-4 text-red-600">Error: {error}</p>;
    if (reviewUser.length === 0) return <p className="text-center py-4">No reviews available.</p>;

    return (
        <section
            className="w-full px-4 sm:px-6 lg:px-8"
            aria-roledescription="carousel"
            aria-label="Client review carousel"
        >
            <div
                ref={containerRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide gap-4 py-6"
            >
                {Reviewdata.map((review, idx) => (
                    <div
                        key={review.id || idx}
                        role="group"
                        aria-label={`Slide ${idx + 1} of ${Reviewdata.length}`}
                        className={`snap-start flex-shrink-0 transition-transform duration-300 ${cardsPerPage === 1
                                ? "w-full"
                                : cardsPerPage === 2
                                    ? "w-1/2"
                                    : cardsPerPage === 3
                                        ? "w-1/3"
                                        : "w-1/4"
                            }`}
                    >
                        <ClientReviewCard
                            clientname={review?.clientname}
                            profilePicture={review?.profilePicture}
                            star={review?.star}
                            reviewHead={review?.reviewHead}
                            review={review?.review}
                        />

                    </div>
                ))}
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-center items-center gap-6 mt-4">
                <button
                    onClick={handlePrevious}
                    aria-label="Previous reviews"
                    className="p-3 cursor-pointer rounded-full border border-gray-300 text-[var(--var-red-col)] hover:bg-gray-100 transition"
                >
                    <GrLinkPrevious size={24} />
                </button>

                {/* Pagination Dots */}
                {/* <div className="hidden lg:flex gap-2">
                    {Array.from({ length: totalPages }).map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => scrollToPage(idx)}
                            aria-label={`Go to page ${idx + 1}`}
                            className={`transition-transform duration-300 ${idx === currentPage
                                    ? "text-[var(--var-red-col)] scale-110"
                                    : "text-gray-300 hover:text-[var(--var-red-col)]"
                                }`}
                        >
                            <GoDotFill size={22} />
                        </button>
                    ))}
                </div> */}

                <button
                    onClick={handleNext}
                    aria-label="Next reviews"
                    className="p-3 cursor-pointer rounded-full border border-gray-300 text-[var(--var-red-col)] hover:bg-gray-100 transition"
                >
                    <GrLinkNext size={24} />
                </button>
            </div>
        </section>
    );
}
