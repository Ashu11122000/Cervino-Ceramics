import React, { useState } from "react";

export default function SearchComponent({ data, onFilter }) {
  const [filters, setFilters] = useState({
    search: "",
    title: "",
    shape: "",
    color: "",
  });

  // Get unique options from the data
  const getUniqueOptions = (key) => {
    return [...new Set(data.map((item) => item[key]))];
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedFilters = { ...filters, [name]: value };
    setFilters(updatedFilters);

    // Filter the data
    const filtered = data.filter((item) => {
      const matchesSearch =
        updatedFilters.search === "" ||
        item.title.toLowerCase().includes(updatedFilters.search.toLowerCase());

      const matchesTitle =
        updatedFilters.title === "" || item.title === updatedFilters.title;

      const matchesShape =
        updatedFilters.shape === "" || item.shape === updatedFilters.shape;

      const matchesColor =
        updatedFilters.color === "" || item.color === updatedFilters.color;

      return matchesSearch && matchesTitle && matchesShape && matchesColor;
    });

    onFilter(filtered);
  };

  return (
    <div className="flex flex-wrap gap-4 p-4 bg-gray-100 rounded-lg shadow">
      <input
        type="text"
        name="search"
        value={filters.search}
        onChange={handleChange}
        placeholder="Search by title..."
        className="p-2 border rounded flex-grow min-w-[150px] max-w-full"
        style={{
          borderColor: "var(--var-red-col)",
          outlineColor: "var(--var-red-col)",
          color: "var(--var-red-col)",
        }}
      />

      <select
        name="title"
        value={filters.title}
        onChange={handleChange}
        className="p-2 border rounded min-w-[120px] flex-shrink"
        style={{ borderColor: "var(--var-red-col)", color: "var(--var-red-col)" }}
      >
        <option value="">All Titles</option>
        {getUniqueOptions("title").map((option, i) => (
          <option key={i} value={option}>
            {option}
          </option>
        ))}
      </select>

      <select
        name="shape"
        value={filters.shape}
        onChange={handleChange}
        className="p-2 border rounded min-w-[120px] flex-shrink"
        style={{ borderColor: "var(--var-red-col)", color: "var(--var-red-col)" }}
      >
        <option value="">All Shapes</option>
        {getUniqueOptions("shape").map((option, i) => (
          <option key={i} value={option}>
            {option}
          </option>
        ))}
      </select>

      <select
        name="color"
        value={filters.color}
        onChange={handleChange}
        className="p-2 border rounded min-w-[120px] flex-shrink"
        style={{ borderColor: "var(--var-red-col)", color: "var(--var-red-col)" }}
      >
        <option value="">All Colors</option>
        {getUniqueOptions("color").map((option, i) => (
          <option key={i} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
