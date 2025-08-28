import React, { useState, useEffect } from "react";
import ProductHeader from "../../Components/ProductComponent/ProductHeader";
import ProductCard from "../../Components/ProductComponent/ProductCard";
import SearchComponent from "../../Components/Filters/SearchComponent";
import CustomizeSection from "../../Components/Single Component/Customize";
import Recommendation from "../../Components/Single Component/Recommendation";
import AllProduct from "../../Zustand/ApiGet/AllProduct";


export default function Commercial() {
  const [filteredData, setFilteredData] = useState([]);

  const { loading, products, error, fetchProduct } = AllProduct();

  // Fetch product data
  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  // console.log(products)

  // Filter for Commercial subtype once data is fetched
useEffect(() => {
  if (products.length > 0) {
    const commercialBricks = products.filter((product) =>
      product.productSubType?.toLowerCase().includes("Residential & Commercial".toLowerCase())
    );
    setFilteredData(commercialBricks);
  }
}, [products]);



  return (
    <>
      <ProductHeader
        text="Commercial Brick"
        image="https://images.pexels.com/photos/207142/pexels-photo-207142.jpeg?auto=compress&cs=tinysrgb&w=600"
        desc="Commercial bricks are specifically designed for commercial construction, including office buildings, shopping centers, and industrial facilities. They are available with diverse finishes and colors, enabling both practical use and unified design."
      />

      {/* Display loading or error message */}
      {loading ? (
        <p className="text-center text-gray-600 py-8">Loading products...</p>
      ) : error ? (
        <p className="text-center text-red-500 py-8">Error loading products.</p>
      ) : (
        <>
          <SearchComponent
            data={products.filter((p) => p.productSubType === "Commercial")}
            onFilter={setFilteredData}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-2 py-4 justify-items-center">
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
                />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No Commercial products found.
              </p>
            )}
          </div>
        </>
      )}

      <CustomizeSection />

      {/* Other products */}
     {/* Other products */}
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
          .filter((product) => product.productSubType !== "Commercial")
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
    </>
  );
}
