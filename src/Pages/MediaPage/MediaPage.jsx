import React, { useEffect } from "react";
import ReactPlayer from "react-player";
import MediaCard from "../../Components/Cards/MediaCard";
import Paragraph from "../../Components/Single Component/Paragraph";
import MediacovStore from "../../Zustand/ApiGet/MediacovStore";

export default function MediaPage() {
    const { mediaList, loading, error, fetchMedia } = MediacovStore();

    useEffect(() => {
        fetchMedia();
    }, [fetchMedia]);
    console.log(mediaList)

    return (
        <>
            {/* Hero Section */}
            <header
                className="relative w-full h-[60dvh] flex items-center justify-center text-center"
                style={{
                    backgroundImage:
                        "url('https://res.cloudinary.com/dy6a2ncau/image/upload/v1750053121/Media_coverage_zzn5tv.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="absolute inset-0 bg-black/60" />
                <h1 className="relative text-4xl md:text-5xl font-extrabold text-white z-10">
                    Media Coverage
                </h1>
            </header>

            {/* Intro Paragraph */}
            <Paragraph
                title={"In the Headlines for All the Right Reasons"}
                desc2={
                    "Cervino Ceramix is transforming the way we construct and perceive spaces, providing a unique selection of top-tier bricks and tiles where longevity meets style. Dedicated to meticulous work and creativity, the brand has rapidly become a reliable source in the construction and architecture materials sector. From rustic feels to stylish contemporary looks, Cervino Ceramix's offerings represent a steadfast focus on quality and visual refinement."
                }
                desc1={
                    "Be it a comfortable home, a state-of-the-art commercial endeavor, or a peaceful outdoor area, Cervino Ceramix helps bring architectural concepts to life. The brand is increasingly recognized for its considered method, eco-friendly operations, and customer-focused principles—solidifying its place in industry features and design exhibitions."
                }
            />

            {/* Video Section */}
            <section className="aspect-w-16  h-96 w-full max-w-full  px-2 py-6">
                {/* Youtube Video Section */}
                <div className="aspect-w-16  h-96 w-full max-w-full px-2 py-2 mx-auto">
                    <ReactPlayer
                        className="rounded-md"
                        url="https://youtu.be/aT-LZS8NfKg?si=nn6edfpvLJo_L9Oy"
                        width="100%"
                        height="100%"
                        controls
                    />
                </div>
            </section>

            {/* Loading/Error/Media Grid */}
            <section className="px-4 py-6">
                {loading && <p className="text-center">Loading media coverage...</p>}
                {error && (
                    <p className="text-center text-red-600">
                        Failed to load media content: {error.message || "Unknown error"}
                    </p>
                )}
                {!loading && !error && mediaList.length === 0 && (
                    <p className="text-center">No media coverage available.</p>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {mediaList.map((item, index) => (
                        <MediaCard
                            key={index}
                            image={item.image}
                            link={item.link}
                            text={item.description}
                        />
                    ))}
                </div>
            </section>
        </>
    );
}
