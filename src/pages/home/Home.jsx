import React, { useContext } from "react";
import bg0 from "../../assets/bg0.gif";
import "./Home.css";
import { category } from "../../Category";
import Product from "../../components/Product/Product";
import { dataContext } from "../../context/UserContext";

function Home() {
  const { cate, setCate } = useContext(dataContext);

  // filter by category click
  const filterProduct = (catName) => {
    const updateData = cate.filter(
      (item) => item.category === catName
    );
    setCate(updateData);
  };

  return (
    <div className="home">
      
      {/* HERO SECTION */}
      <div className="hero-bg">
        <img src={bg0} alt="banner" />
      </div>

      {/* CATEGORY SECTION */}
      <div className="category-section">
        {category.slice(0, 5).map((item) => (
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
      <h1>Trending Products</h1>

      <div className="product-section">
        {cate.length === 0 ? (
          <h2>No Products Found</h2>
        ) : (
          cate.slice(0, 7).map((item) => (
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

export default Home;