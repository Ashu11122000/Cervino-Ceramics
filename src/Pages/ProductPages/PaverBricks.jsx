import React, { useState, useEffect } from "react";
import ProductHeader from "../../Components/ProductComponent/ProductHeader";
import ProductCard from "../../Components/ProductComponent/ProductCard";
import CustomizeSection from "../../Components/Single Component/Customize";
import Recommendation from "../../Components/Single Component/Recommendation";
import SearchComponent from "../../Components/Filters/SearchComponent";
import AllProduct from "../../Zustand/ApiGet/AllProduct";

export default function PaverBricks() {
  const [filteredData, setFilteredData] = useState([]);
  const { loading, products, error, fetchProduct } = AllProduct();

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  useEffect(() => {
    if (products.length > 0) {
      const paver = products.filter((p) => p.title === "Pavers");
      setFilteredData(paver);
    }
  }, [products]);

  return (
    <main className="max-w-screen-full mx-auto py-6">
      {/* Header Section */}
      <header role="banner" className="mb-8">
        <ProductHeader
          text="Pavers Bricks"
          image="https://images.pexels.com/photos/207142/pexels-photo-207142.jpeg?auto=compress&cs=tinysrgb&w=600"
          desc="Paver Bricks are long-lasting, offer good traction, and are built to handle substantial foot and vehicle use. This makes them perfect for drives, paths, patios, and gardening. They come in many shades, finishes, and designs, providing both practicality and visual interest, and improving outside areas with a classic, stylish appearance."
        />
      </header>

      {/* Filter Component */}
      <section aria-label="Filter Products Section" className="mb-6">
        <SearchComponent
          data={products.filter((p) => p.productSubType === "Pavers")}
          onFilter={setFilteredData}
        />
      </section>

      {/* Filtered Product Grid */}
      <section aria-label="Filtered Paver Bricks Products" className="mb-12 p-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
          {filteredData.length > 0 ? (
            filteredData.map((tile) => (
              <ProductCard
                key={tile._id}
                name={tile.title}
                image={tile.productImage}
                type={tile.productType}
                color={tile.color}
                size={tile.size}
                shape={tile.shape}
                minimumOrder={tile.minimumOrder}
                price={tile.price}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-600">
              No bricks match your search criteria.
            </p>
          )}
        </div>
      </section>

      {/* Customize Section */}
      <section aria-label="Customize Section" className="mb-10">
        <CustomizeSection />
      </section>


      {/* Other Products Recommendation */}
      <section aria-labelledby="other-products-heading" className="mb-10">
        <h2
          id="other-products-heading"
          className="text-[var(--var-red-col)] text-center text-2xl font-semibold mb-4"
        >
          Other Products
        </h2>

        <div
          className="w-full overflow-x-auto px-2 py-3 scrollbar-thin"
          style={{
            scrollbarColor: "var(--var-red-col) transparent",
          }}
        >
          <div className="flex gap-4 min-w-max">
            {products
              .filter((p) => p.productSubType !== "Pavers")
              .map((brick) => (
                <div key={brick._id} className="min-w-[250px] flex-shrink-0">
                  <Recommendation
                    image={brick.productImage}
                    text={brick.title}
                    alt={`Recommendation: ${brick.title}`}
                    path={`/product/${brick._id}`}
                  />
                </div>
              ))}
          </div>
        </div>
      </section>


      {/* Custom Scrollbar Styling */}
      <style>
        {`
          div::-webkit-scrollbar {
            height: 6px;
          }
          div::-webkit-scrollbar-track {
            background: transparent;
          }
          div::-webkit-scrollbar-thumb {
            background-color: var(--var-red-col);
            border-radius: 3px;
          }
        `}
      </style>
    </main>
  );
}
