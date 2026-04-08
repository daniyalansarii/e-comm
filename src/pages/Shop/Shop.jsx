import React, { useState } from "react";
import "./Shop.css";
import { category } from "../../Category";
import { dummydata } from "../../dummydata";
import Product from "../../components/Product/Product";
import { FcShop } from "react-icons/fc";
function Shop() {
  const [cate, setCate] = useState(dummydata);

  const filterProduct = (category) => {
    if (category == "All") {
      setCate(dummydata);
    } else {
      const updateData = dummydata.filter((item) => item.category === category);
      setCate(updateData);
    }
  };
  return (
    <div className="shop">
        <div className="heading">
            <span>Shop</span>
            <FcShop/>
        </div>
      <div className="category-section">
        {category.map((item) => (
          <div
            className="category-card"
            onClick={() => {
              filterProduct(item.name);
            }}
          >
            <img src={item.image} alt="image" />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
      <div className="product-section">
        {cate.map((item) => (
          <Product image={item.image} name={item.name} price={item.price} id={item.id} />
        ))}
      </div>
    </div>
  );
}

export default Shop;
