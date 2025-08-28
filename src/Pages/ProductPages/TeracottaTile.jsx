import React, { useState, useEffect } from "react";
import ProductHeader from "../../Components/ProductComponent/ProductHeader";
import ProductCard from "../../Components/ProductComponent/ProductCard";
import Customize from "../../Components/Single Component/Customize";
import Recommendation from "../../Components/Single Component/Recommendation";
import SearchComponent from "../../Components/Filters/SearchComponent";
import AllProduct from "../../Zustand/ApiGet/AllProduct";

export default function TeracottaTile() {
  const [filteredData, setFilteredData] = useState([]);
  const { loading, products, error, fetchProduct } = AllProduct();

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  useEffect(() => {
    if (products.length > 0) {
      const terraTiles = products.filter(
        (p) => p.productSubType === "Teracotta Tile"
      );
      setFilteredData(terraTiles);
    }
  }, [products]);

  // Filter recommended products excluding "Teracotta Tile"
  const recommendedProducts = products.filter(
    (p) => p.productSubType !== "Teracotta Tile"
  );

  return (
    <main className="max-w-screen-full mx-auto py-6">
      <ProductHeader
        text="Teracotta Tile"
        image="https://images.pexels.com/photos/207142/pexels-photo-207142.jpeg?auto=compress&cs=tinysrgb&w=600"
        desc="Terracottas are classic tiles, which give a classic look to their earthy hues and are known for their rustic character and enduring attractiveness. These types of tiles give great resilience, protection against temperature, and slip resistance. Terracotta tiles bring an element of conventional elegance to any surface."
      />

      <section aria-label="Search Teracotta Tiles" className="mb-6 px-4">
        <SearchComponent
          data={products.filter((p) => p.productSubType === "Teracotta Tile")}
          onFilter={setFilteredData}
        />
      </section>

      <section className="px-2 py-4">
        {loading ? (
          <p className="text-center text-gray-600">Loading products...</p>
        ) : error ? (
          <p className="text-center text-red-500">Error loading products.</p>
        ) : filteredData.length > 0 ? (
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
          <div className="text-center py-8 text-gray-500 text-lg">
            No tiles of this type are available currently.
          </div>
        )}
      </section>

      <Customize />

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
                  path={brick.link || `/product/${brick._id || brick.id}`}
                  alt={`Recommendation: ${brick.title || brick.type}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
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
      `}</style>
    </main>
  );
}
