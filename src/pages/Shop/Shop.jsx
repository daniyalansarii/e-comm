import React, { useState, useContext } from "react";
import "./Shop.css";
import { category } from "../../Category";
import { dummydata } from "../../dummydata";
import Product from "../../components/Product/Product";
import { FcShop } from "react-icons/fc";
import { dataContext } from "../../context/UserContext";

function Shop() {
  const [cate, setCate] = useState(dummydata);
  const { input } = useContext(dataContext);

  // CATEGORY FILTER (uses your existing "All" from data)
  const filterProduct = (catName) => {
    if (catName === "All") {
      setCate(dummydata);
    } else {
      const updateData = dummydata.filter(
        (item) => item.category === catName
      );
      setCate(updateData);
    }
  };

  // SEARCH FILTER (on top of category)
  const filteredData = cate.filter((item) =>
    item.name.toLowerCase().includes(input.toLowerCase())
  );

  return (
    <div className="shop">

      {/* HEADER */}
      <div className="heading">
        <span>Shop</span>
        <FcShop />
      </div>

      {/* CATEGORY SECTION (NO extra "All" added) */}
      <div className="category-section">
        {category.map((item) => (
          <div
            key={item.id}
            className="category-card"
            onClick={() => filterProduct(item.name)}
          >
            <img src={item.image} alt={item.name} />
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      {/* PRODUCTS */}
      <div className="product-section">
        {filteredData.length === 0 ? (
          <h2>No Products Found</h2>
        ) : (
          filteredData.map((item) => (
            <Product
              key={item.id}
              image={item.image}
              name={item.name}
              price={item.price}
              id={item.id}
            />
          ))
        )}
      </div>

    </div>
  );
}

export default Shop;