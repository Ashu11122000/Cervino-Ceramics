import React, { useState, useEffect } from "react";
import ProductHeader from "../../Components/ProductComponent/ProductHeader";
import ProductCard from "../../Components/ProductComponent/ProductCard";
import CustomizeSection from "../../Components/Single Component/Customize";
import Recommendation from "../../Components/Single Component/Recommendation";
import SearchComponent from "../../Components/Filters/SearchComponent";
import AllProduct from "../../Zustand/ApiGet/AllProduct";

export default function Residential() {
  const [filteredData, setFilteredData] = useState([]);
  const { loading, products, error, fetchProduct } = AllProduct();

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  useEffect(() => {
    if (products.length > 0) {
      const residential = products.filter((p) =>
        p.productSubType?.toLowerCase().includes("residential".toLowerCase()) && p.productType?.toLowerCase().includes("Bricks".toLowerCase())
      );
      setFilteredData(residential);
    }
  }, [products]);


  const recommendedProducts = products.filter((p) =>
    !p.productSubType?.toLowerCase().includes("residential".toLowerCase)
  );


  return (
    <main className="max-w-screen-full mx-auto py-6">
      {/* Header */}
      <header role="banner" className="mb-8">
        <ProductHeader
          text="Residential Brick"
          image="https://images.pexels.com/photos/207142/pexels-photo-207142.jpeg?auto=compress&cs=tinysrgb&w=600"
          desc="Residential bricks are perfectly combined with sturdiness, aesthetics, and eco-friendliness. Suitable for both traditional and contemporary designs, residential bricks bring enduring appeal and structural soundness to any home. These types of bricks also add charm and structural integrity to any living space."
        />
      </header>

      {/* Filter */}
      <section aria-label="Filter Section" className="mb-6">
        <SearchComponent
          data={products.filter((p) => p.productSubType === "Residential")}
          onFilter={setFilteredData}
        />
      </section>

      {/* Filtered Products */}
      <section aria-label="Filtered Residential Products" className="mb-12 p-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
          {filteredData.length > 0 ? (
            filteredData.map((tile, index) => (
              <ProductCard
                key={tile._id || index}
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
              No products match your search criteria.
            </p>
          )}
        </div>
      </section>

      {/* Customize */}
      <section aria-label="Customize Section" className="mb-10">
        <CustomizeSection />
      </section>

      {/* Other Products */}
      <section aria-labelledby="other-products-heading" className="mb-10">
        <h2
          id="other-products-heading"
          className="text-[var(--var-red-col)] text-center text-2xl font-semibold mb-4"
        >
          Other Products
        </h2>

        <div
          className="w-full overflow-x-auto px-2 py-3 scrollbar-thin"
          style={{ scrollbarColor: "var(--var-red-col) transparent" }}
        >
          <div className="flex gap-4 min-w-max">
            {recommendedProducts.map((brick, index) => (
              <div key={brick._id || index} className="min-w-[250px] flex-shrink-0">
                <Recommendation
                  image={brick.productImage}
                  text={brick.title}
                  path={`/product/${brick._id}`}
                  alt={`Recommendation: ${brick.title}`}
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
