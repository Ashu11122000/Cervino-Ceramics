import React, { useState, useEffect } from "react";
import ProductHeader from "../../Components/ProductComponent/ProductHeader";
import ProductCard from '../../Components/ProductComponent/ProductCard';
import CustomizeSection from "../../Components/Single Component/Customize";
import Recommendation from "../../Components/Single Component/Recommendation";
import Searchcomponent from '../../Components/Filters/SearchComponent';
import AllProduct from "../../Zustand/ApiGet/AllProduct";

export default function HallowBricks() {
  const [filteredData, setFilteredData] = useState([]);
  const { loading, products, error, fetchProduct } = AllProduct();

  // Fetch products on mount
  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  console.log(products)

  // Filter Hollow Bricks when products update
  useEffect(() => {
    if (products.length > 0) {
      const commercialBricks = products.filter((product) =>
        product.title?.toLowerCase().includes("Hole".toLowerCase())
      );
      setFilteredData(commercialBricks);
    }
  }, [products]);

  return (
    <>
      <ProductHeader
        text="Hole Bricks"
        image="https://images.pexels.com/photos/207142/pexels-photo-207142.jpeg?auto=compress&cs=tinysrgb&w=600"
        desc="Hollow bricks are modern construction components, engineered with internal voids. This design makes them lighter and more effective compared to standard solid bricks. They provide superior insulation against heat and noise, helping to lower construction expenses and speed up building timelines."
      />

      {loading ? (
        <p className="text-center text-gray-600 py-8">Loading products...</p>
      ) : error ? (
        <p className="text-center text-red-500 py-8">Error loading products.</p>
      ) : (
        <>
          <Searchcomponent
            data={products.filter((p) => p.productSubType === "Hallow Bricks")}
            onFilter={setFilteredData}
          />

          <div className="px-2 py-4">
            {filteredData.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 justify-items-center">
                {filteredData.map((brick) => (
                  <ProductCard
                    key={brick._id}
                    name={brick.title}
                    image={brick.productImage}
                    price={brick.price}
                    type={brick.productType}
                    color={brick.color}
                    size={brick.size}
                    shape={brick.shape}
                    minimumOrder={brick.minimumOrder}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center text-lg text-gray-600 py-10">
                No Hallow Bricks are available at the moment.
              </div>
            )}
          </div>
        </>
      )}

      <CustomizeSection />

{/* Product Explore */}
      {products.length > 0 && (
  <section aria-labelledby="other-products-heading">
    <h2
      id="other-products-heading"
      className="text-[var(--var-red-col)] text-center text-2xl font-semibold mb-2"
    >
      Other Products
    </h2>

    <div
      className="w-full overflow-x-auto px-4 py-2 scrollbar-thin"
      style={{ scrollbarColor: `var(--var-red-col) transparent` }}
    >
      <div className="flex gap-4 min-w-max">
        {products
          .filter((p) => p.productSubType !== "Hallow Bricks")
          .map((product) => (
            <div key={product._id} className="min-w-[250px]">
              <Recommendation
                image={product.productImage}
                text={product.title}
                alt={`Recommendation: ${product.title}`}
                path={product.link || "#"}
              />
            </div>
          ))}
      </div>
    </div>
  </section>
)}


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
    </>
  );
}
