import React, { useEffect, useState } from "react";
import { FaHammer } from "react-icons/fa6";

export default function PlaceBid({ isOpen, onClose, item }) {
  const [currencies, setCurrencies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((res) => res.json())
      .then((data) => {
        if (data?.rates) setCurrencies(Object.keys(data.rates));
        else setCurrencies(["USD", "EUR", "INR"]); // fallback
      })
      .catch((error) => {
        console.error("Currency fetch error:", error);
        setCurrencies(["USD", "EUR", "INR"]); // fallback
      });
  }, []);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const bidAmount = Number(formData.get("bidAmount"));
    const currency = formData.get("currency");
    const quantity = Number(formData.get("quantity"));

    if (!bidAmount || !currency || !quantity) {
      alert("Please fill all fields correctly.");
      return;
    }

    if (quantity < 1000) {
      alert("Minimum quantity should be 1000.");
      return;
    }

   const token = localStorage.getItem("token");
console.log("Token from localStorage:", token);

if (!token) {
  alert("You must be logged in to place a bid.");
  return;
}


    const payload = {
      bidAmount,
      currency,
      quantity,
      item: item?.name || "N/A",
      itemId: item?.id || null,
    };

    try {
      setLoading(true);
      const response = await fetch(
        "http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/api/bid-place",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Server error response:", errorText);
        throw new Error(`Failed to submit bid: ${response.status}`);
      }

      const result = await response.json();
      console.log("Bid submitted successfully:", result);
      alert("Your bid has been submitted successfully!");
      onClose && onClose();
    } catch (error) {
      console.error("Bid submission error:", error);
      alert("Something went wrong while submitting your bid.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-bid-title"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 relative animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="relative mb-6 text-left">
          <h2
            id="place-bid-title"
            className="text-xl font-bold text-[var(--var-red-col)]"
          >
            Place Your Bid{item?.name ? ` - ${item.name}` : ""}
          </h2>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 p-1 px-2 text-gray-500 hover:text-[var(--var-red-col)] transition rounded-full border cursor-pointer"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5 text-gray-700">
          <div>
            <label htmlFor="bidAmount" className="block font-medium mb-1">
              Bid Amount <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="bidAmount"
              name="bidAmount"
              placeholder="Enter bid amount per brick"
              min={0}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--var-red-col)]"
            />
          </div>

          <div>
            <label htmlFor="currency" className="block font-medium mb-1">
              Currency <span className="text-red-500">*</span>
            </label>
            <select
              id="currency"
              name="currency"
              defaultValue=""
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--var-red-col)]"
            >
              <option value="" disabled>
                Choose a currency
              </option>
              {currencies.map((cur) => (
                <option key={cur} value={cur}>
                  {cur}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="quantity" className="block font-medium mb-1">
              Minimum Quantity <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              placeholder="Minimum order quantity (e.g. 1000)"
              min={1000}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--var-red-col)]"
            />
          </div>

          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="text-gray-600 border border-gray-300 px-4 py-2 rounded-md font-medium hover:text-[var(--var-red-col)] transition"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 bg-[var(--var-red-col)] text-white px-5 py-2 rounded-md font-semibold hover:bg-red-700 transition"
              disabled={loading}
            >
              <FaHammer />
              {loading ? "Submitting..." : "Submit Bid"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
