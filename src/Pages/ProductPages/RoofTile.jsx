import React, { useState, useEffect } from "react";
import ProductHeader from "../../Components/ProductComponent/ProductHeader";
import ProductCard from '../../Components/ProductComponent/ProductCard';
import CustomizeSection from "../../Components/Single Component/Customize";
import Recommendation from "../../Components/Single Component/Recommendation";
import SearchComponent from "../../Components/Filters/SearchComponent";
import AllProduct from "../../Zustand/ApiGet/AllProduct";

export default function RoofTile() {
  const [filteredData, setFilteredData] = useState([]);
  const { loading, products, error, fetchProduct } = AllProduct();

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  useEffect(() => {
    if (products.length > 0) {
      const roofTiles = products.filter((p) => p.title === "Roof Tiles");
      setFilteredData(roofTiles);
    }
  }, [products]);

  // Filter products for recommendations excluding Roof Tiles
  const recommendedProducts = products.filter((p) => p.productSubType !== "Roof Tiles");

  return (
    <main className="max-w-screen-full mx-auto py-6">
      <ProductHeader
        text="Roof Tiles"
        image="https://images.pexels.com/photos/207142/pexels-photo-207142.jpeg?auto=compress&cs=tinysrgb&w=600"
        desc="Roofing tiles are durable, long-lasting materials used to protect rooftops and improve their look. Made from clay, concrete, or ceramic, they offer excellent insulation, strength, and resistance to harsh weather."
      />

      <section aria-label="Search Roof Tiles" className="mb-6 px-4">
        <SearchComponent
          data={products.filter((p) => p.productSubType === "Roof Tile")}
          onFilter={setFilteredData}
        />
      </section>

      <section className="px-2 py-4">
        {filteredData.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
            {filteredData.map((tile) => (
              <ProductCard
                key={tile._id || tile.id}
                name={tile.title || tile.name}
                image={tile.productImage || tile.image}
                price={tile.price}
                type={tile.productType}
                color={tile.color}
                size={tile.size}
                shape={tile.shape}
                minimumOrder={tile.minimumOrder}
              />
            ))}
          </div>
        ) : (
          <div className="text-center text-lg text-gray-600 py-10">
            No Roof Tiles available at the moment.
          </div>
        )}
      </section>

      <CustomizeSection />

      {/* Other products */}
      <section aria-labelledby="other-products-heading" className="mb-10 px-4">
        <h2
          id="other-products-heading"
          className="text-[var(--var-red-col)] text-center text-2xl font-semibold mb-2"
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
                  image={brick.productImage || brick.image}
                  text={brick.title || brick.type}
                  alt={`Recommendation: ${brick.title || brick.type}`}
                  path={brick.link || `/product/${brick._id || brick.id}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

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
