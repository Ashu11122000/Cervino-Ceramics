import React, { useRef, useEffect } from "react";
import ArticleCard from "../Cards/ArticleCard";
import { GrLinkNext } from "react-icons/gr";
import BlogStore from '../../Zustand/ApiGet/BlogStore';

export default function LandingBlogFeatured() {
  const { blog, loading, error, fetchBlog } = BlogStore();

  const scrollRef = useRef(null);
  const animationFrameId = useRef(null);
  const targetScrollLeft = useRef(0);
  const isAnimating = useRef(false);

  useEffect(() => {
    fetchBlog();
  }, [fetchBlog]);

  // Smooth scroll and keyboard handlers omitted for brevity, keep your existing logic

  // Helper: parse blogContent HTML to extract image, title, desc
  function parseBlogContent(htmlString) {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlString, "text/html");

      // Extract image src
      const imgTag = doc.querySelector("img");
      const image = imgTag ? imgTag.getAttribute("src") : null;

      // Extract title - first <strong> inside <p> or just first <strong>
      const strongTag = doc.querySelector("p strong") || doc.querySelector("strong");
      const title = strongTag ? strongTag.textContent : "Untitled";

      // Extract description - first <p> after title or next <p> sibling
      let desc = "";
      if (strongTag) {
        // Try to get next sibling <p> text
        const pTags = Array.from(doc.querySelectorAll("p"));
        const index = pTags.findIndex(p => p.contains(strongTag));
        if (index !== -1 && pTags[index + 1]) {
          desc = pTags[index + 1].textContent.trim();
        }
      }
      if (!desc) {
        // fallback: get first <p> text if available
        const firstP = doc.querySelector("p");
        desc = firstP ? firstP.textContent.trim() : "";
      }

      return { image, title, desc };
    } catch (err) {
      console.warn("Failed to parse blogContent", err);
      return { image: null, title: "Untitled", desc: "" };
    }
  }

  if (loading) return <p>Blog is Loading...</p>;
  if (error) return <p>Error: {error.message || "Something went wrong"}</p>;

  return (
    <section className="px-2 py-3 mx-auto">
      <header className="text-center mb-2">
        <h2 className="sm:text-3xl text-2xl font-extrabold text-[var(--var-red-col)]">
          Featured Articles
        </h2>
        <div className="max-w-full mx-auto flex items-center justify-center gap-4 p-4 rounded-xl">
          <p className="text-gray-700 text-base">
            Stay updated with our latest insights and tutorials in web development.
          </p>
        </div>
        <i className="flex items-center justify-center text-xs text-gray-400 gap-3">
          scroll for more
          <GrLinkNext
            className="bg-gray-100 p-2 text-[var(--var-red-col)] text-3xl rounded-full"
            aria-label="Next"
          />
        </i>
      </header>

      <div
        ref={scrollRef}
        className="flex overflow-x-scroll p-2 gap-6 hide-scrollbar outline-none"
        tabIndex={0}
        aria-label="Featured articles horizontal scroll container"
      >
        {/* Render dynamic blogs */}
        {Array.isArray(blog) && blog.length > 0 ? (
          blog.map(({ _id, blogContent }) => {
            const { image, title, desc } = parseBlogContent(blogContent);
            return (
              <article key={_id} className="min-w-[300px] sm:min-w-[350px]">
                <ArticleCard
                  articleHeading={title}
                  articleDesc={desc}
                  image={image}
                  altText={title}
                  link="/blogs" // or dynamic link if available
                />
              </article>
            );
          })
        ) : (
          <p>No blogs found</p>
        )}

        {/* Render your static articles here if you want */}
      </div>

      <style>
        {`
          .hide-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: #d9534f #f1f1f1;
          }
          .hide-scrollbar::-webkit-scrollbar {
            height: 6px;
          }
          .hide-scrollbar::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 3px;
          }
          .hide-scrollbar::-webkit-scrollbar-thumb {
            background-color: #d9534f;
            border-radius: 3px;
          }
          .outline-none:focus-visible {
            outline: 3px solid var(--var-red-col);
            outline-offset: 2px;
          }
        `}
      </style>
    </section>
  );
}
