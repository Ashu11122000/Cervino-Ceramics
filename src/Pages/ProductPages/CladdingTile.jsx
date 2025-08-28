import React, { useState, useEffect } from "react";
import ProductHeader from "../../Components/ProductComponent/ProductHeader";
import ProductCard from '../../Components/ProductComponent/ProductCard';
import CustomizeSection from "../../Components/Single Component/Customize";
import Recommendation from "../../Components/Single Component/Recommendation";
import SearchComponent from "../../Components/Filters/SearchComponent";
import AllProduct from "../../Zustand/ApiGet/AllProduct";

export default function CladdingTile() {
  const [filteredData, setFilteredData] = useState([]);
  const { loading, products, error, fetchProduct } = AllProduct();

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);
  console.log(products)

 useEffect(() => {
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes("Cladding".toLowerCase())
  );
  setFilteredData(filtered);
}, [products]);


  return (
    <>
      <ProductHeader
        text="Cladding Tiles"
        image="https://images.pexels.com/photos/207142/pexels-photo-207142.jpeg?auto=compress&cs=tinysrgb&w=600"
        desc="Cladding tiles are applied as decorative and safeguarding layers to improve the outside and inside walls of structures. Cladding tiles are better known for their durability and weather resistance; they are also used for a stylish finish."
      />

      <SearchComponent data={filteredData} onFilter={setFilteredData} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-2 py-4 justify-items-center">
        {filteredData.map((tile, index) => (
          <ProductCard
            key={index}
            name={tile.title}
            image={tile.productImage}
            type={tile.productType}
            color={tile.color}
            size={tile.size}
            shape={tile.shape}
            supplyAbility={tile.supplyAbility}
            minimumOrder={tile.minimumOrder}
            price={tile.price || "Price on Request"}
          />
        ))}
      </div>

      <CustomizeSection />

      <section aria-labelledby="other-products-heading">
        <h2
          id="other-products-heading"
          className="text-[var(--var-red-col)] text-center text-2xl font-semibold mb-2"
        >
          Other Products
        </h2>

        <div
          className="w-full overflow-x-auto px-4 py-2 scrollbar-thin"
          style={{
            scrollbarColor: `var(--var-red-col) transparent`,
          }}
        >
          <div className="flex gap-4 min-w-max">
            {filteredData.map((brick, index) => (
              <div key={index} className="min-w-[250px]">
                <Recommendation
                  image={brick.productImage}
                  text={brick.title}
                  alt={`Recommendation: ${brick.productType}`}
                  path={brick.link || "#"}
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
    </>
  );
}
