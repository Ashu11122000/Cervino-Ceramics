import React from "react";
import { useNavigate } from "react-router-dom"; 

export default function MediaCard({ image, text, link }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => link && navigate(link)} 
      className="flex flex-col cursor-pointer items-start bg-[var(--var-red-col)]/10 border-[1px] border-[var(--var-red-col)]
      sm:items-center gap-4 p-4 rounded-lg shadow-md hover:shadow-lg transition"
    >
      <img
        className="h-44 w-full object-cover rounded-md"
        src={image}
        alt="Media Coverage"
      />
      <span className="font-light text-left text-gray-800">
        {text}
      </span>
    </div>
  );
}
