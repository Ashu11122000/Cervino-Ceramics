import React, { useState, useMemo, useEffect } from "react";
import debounce from "lodash/debounce";
import { IoSearch } from "react-icons/io5";
import BlogCard from "../../Components/Cards/BlogCard";
import Paragraph from "../../Components/Single Component/Paragraph";
import BlogStore from "../../Zustand/ApiGet/BlogStore";

export default function BlogsPage() {
  const [inputValue, setInputValue] = useState("");
  const [search, setSearch] = useState("");

  const { loading, error, blog, fetchBlog } = BlogStore();

  useEffect(() => {
    fetchBlog();
  }, [fetchBlog]);

  // Parse blogContent HTML to extract image, title, desc for card display
  function parseBlogContent(htmlString) {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlString, "text/html");

      const imgTag = doc.querySelector("img");
      const image = imgTag ? imgTag.getAttribute("src") : null;

      const strongTag = doc.querySelector("p strong") || doc.querySelector("strong");
      const title = strongTag ? strongTag.textContent : "Untitled";

      let desc = "";
      if (strongTag) {
        const pTags = Array.from(doc.querySelectorAll("p"));
        const index = pTags.findIndex((p) => p.contains(strongTag));
        if (index !== -1 && pTags[index + 1]) {
          desc = pTags[index + 1].textContent.trim();
        }
      }
      if (!desc) {
        const firstP = doc.querySelector("p");
        desc = firstP ? firstP.textContent.trim() : "";
      }

      return { image, title, desc };
    } catch {
      return { image: null, title: "Untitled", desc: "" };
    }
  }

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
    setInputValue(e.target.value);
    debouncedSetSearch(e.target.value);
  };

  // Fallback static blogs if backend data is empty
  const blogDataFallback = [
    {
      image:
        "https://images.pexels.com/photos/31954114/pexels-photo-31954114/free-photo-of-classic-stone-building-surrounded-by-lush-greenery.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
      title: "The Journey of a Brick: From Clay to Construction",
      desc: "Explore the brick-making process — from raw material sourcing to firing and final quality checks — showcasing your commitment to craftsmanship.",
      date: "May 15, 2025",
    },
    // Add more fallback blogs if needed
  ];

  // Prepare parsed and filtered blogs for list display
  const parsedBlogs = (blog && blog.length > 0
    ? blog.map((item) => {
        if (item.blogContent) {
          const { image, title, desc } = parseBlogContent(item.blogContent);
          return {
            image,
            title,
            desc,
            date: item.date || "",
          };
        }
        return {
          image: item.image || "",
          title: item.title || "Untitled",
          desc: item.desc || "",
          date: item.date || "",
        };
      })
    : blogDataFallback
  ).filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col bg-[var(--var-red-col)]/50 min-h-screen">
      <header
        className="relative w-full h-[60dvh] flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/dy6a2ncau/image/upload/v1750052151/Blogs_kkhgoh.jpg')",
          backgroundSize: "center",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <h1 className="relative text-4xl md:text-5xl font-extrabold text-white">Blogs</h1>
      </header>

      <Paragraph
        title={"Fueling Ideas, One Blog at a Time"}
        desc1={
          "At Cervino Ceramix, we think that every appealing area is built on quality materials. That is the reason we provide a thoughtfully selected range of bricks and tiles. They seamlessly merge lasting design with robust endurance. Regardless if you are imagining a cozy home, a chic commercial building, or a striking outdoor setting, Cervino Ceramix offers the optimal choices."
        }
        desc2={
          "These help make your concept real. Our offerings are made with care, using premium materials built to last and embracing eco-friendly methods. Enhance your area with Cervino Ceramix — where resilience meets design, and visions become structures."
        }
      />

      <div className="flex justify-end w-full px-2 mt-2">
        <div className="bg-transparent border-[var(--var-red-col)] w-full border-b-[1px] sm:w-1/4 px-4 py-2 flex items-center">
          <input
            type="text"
            placeholder="Search blogs by title or description..."
            value={inputValue}
            onChange={handleChange}
            className="outline-none text-white font-semibold bg-transparent flex-1"
          />
          <IoSearch className="h-5 w-5 text-[var(--var-red-col)] cursor-pointer" />
        </div>
      </div>

      {loading && (
        <div className="text-center py-8 text-white font-semibold">Loading blogs...</div>
      )}

      {error && (
        <div className="text-center py-8 text-red-400 font-semibold">
          Error loading blogs: {error.message || error.toString()}
        </div>
      )}

      {!loading && !error && (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-4 py-2">
          {parsedBlogs.length > 0 ? (
            parsedBlogs.map((blogItem, index) => (
              <BlogCard
                key={index}
                image={blogItem.image}
                title={blogItem.title}
                desc={blogItem.desc}
                date={blogItem.date}
              />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-300 text-lg font-medium">
              No blogs found for "{search}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}
