import React, { useState, useMemo, useEffect } from "react";
import debounce from "lodash/debounce";
import { IoSearch } from "react-icons/io5";
import PortfolioCard from "../../Components/Cards/PortfolioCard";
import Paragraph from "../../Components/Single Component/Paragraph";
import PortfolioStore from "../../Zustand/ApiGet/PortfolioStore";
export default function PortfolioPage() {
    const [photo, setPhoto] = useState(4);
    const [inputValue, setInputValue] = useState("");
    const [search, setSearch] = useState("");
    const {portfolioList, loading,error,fetchPortfolio} = PortfolioStore();

    useEffect(()=>{
        fetchPortfolio();
    },[fetchPortfolio])
    console.log(portfolioList)

    const portfolioData = portfolioList;

    const photoHandler = () => {
        setPhoto(prev => prev * 2);
    };

    const debouncedSetSearch = useMemo(
        () =>
            debounce((value) => {
                setSearch(value);
            }, 500),
        []
    );

    useEffect(() => {
        return () => {
            debouncedSetSearch.cancel();
        };
    }, [debouncedSetSearch]);

    const handleChange = (e) => {
        setInputValue(e.target.value); // update input immediately
        debouncedSetSearch(e.target.value); // update search debounced
    };


    const filteredData = portfolioData.filter(item =>
        item.buildingName.toLowerCase().includes(search.toLowerCase()) ||
        item.place.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col">
            {/* Hero Header */}
            <header
                className="relative w-full h-[60dvh] flex items-center justify-center text-center"
                style={{
                    backgroundImage: `url('https://images.pexels.com/photos/5244025/pexels-photo-5244025.jpeg?auto=compress&cs=tinysrgb&w=600')`,
                    backgroundSize: "cover",
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 bg-black/60" />
                <h1 className="relative text-4xl md:text-5xl font-extrabold text-white">Portfolio</h1>
            </header>
            <Paragraph
                title={"Crafted Spaces, Timeless Impressions"}
                desc1={"Our portfolio showcases the faith our clients have in us, along with the dedication we pour into each undertaking. Whether it's refined home interiors, striking commercial facades, or peaceful outdoor areas, Cervino Ceramix bricks and tiles have contributed to crafting spaces that are durable and undeniably stunning."}
                desc2={"Each project we undertake embodies a distinct vision, integrating intelligent design, sturdy materials, and expert craftsmanship. Browse our portfolio to witness how ideas are transformed into lovely, lasting environments designed to motivate."}
            />

            {/* Search Bar Container */}
            <div className="flex justify-end w-full px-2 mt-2">
                <div className="bg-transparent border-[var(--var-red-col)] w-full border-b-[1px]  sm:w-1/4 px-4 py-2 flex items-center">
                    <input
                        type="text"
                        placeholder="Search by project or location..."
                        value={inputValue}
                        onChange={handleChange}
                        className="outline-none text-[var(--var-red-col)] bg-transparent flex-1"
                    />
                    <IoSearch className="h-5 w-5 text-[var(--var-red-col)] cursor-pointer" />
                </div>
            </div>


            {/* Grid List */}
            <div className="grid grid-cols-1 gap-4 px-4 py-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredData.slice(0, photo).map((e, index) => (
                    <PortfolioCard
                        key={index}
                        image={e.imageFile}
                        location={e.place}
                        project={e.buildingName}
                    />
                ))}
            </div>

            {/* Load More Button */}
            {photo < filteredData.length && (
                <div className="text-center my-4">
                    <button
                        onClick={photoHandler}
                        className="px-6 py-2 cursor-pointer bg-[var(--var-red-col)] text-white rounded hover:bg-red-700 transition"
                    >
                        Load More
                    </button>
                </div>
            )}
        </div>
    );
}
