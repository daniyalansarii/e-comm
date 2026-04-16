import React, { useContext, useEffect } from "react";
import { FcShop } from "react-icons/fc";
import { CiSearch } from "react-icons/ci";
import { IoMdCart } from "react-icons/io";
import "./Nav.css";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { dataContext } from "../../context/UserContext";
import { dummydata } from "../../dummydata";
function Nav() {
  let items = useSelector((state) => state);
  let { input, setInput, cate, setCate } = useContext(dataContext);
  console.log(input);

  useEffect(() => {
    console.log("Input:", input);

    const newList = dummydata.filter((item) =>
      item.name.toLowerCase().includes(input.toLowerCase()),
    );

    console.log("Filtered:", newList);

    setCate(newList);
  }, [input]);

  return (
    <div className="nav">
      <div className="top-nav">
        <Link to={"/"}>
          {" "}
          <div className="logo">
            <span>D-Shop</span>
            <FcShop />
          </div>
        </Link>
        <form className="search-box" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Search Items"
            onChange={(e) => setInput(e.target.value)}
            value={input}
          />
          <button>
            <CiSearch />
          </button>
        </form>
        <Link to={"/cart"}>
          {" "}
          <div className="cart-box">
            <IoMdCart />
            <span>{items.cart.length}</span>
          </div>
        </Link>
      </div>

      <div className="bottom-nav">
        <Link to={"/"}>
          {" "}
          <li>Home</li>{" "}
        </Link>
        <Link to={"/shop"}>
          {" "}
          <li>Shop</li>{" "}
        </Link>
        <Link to={"/cart"}>
          {" "}
          <li>Cart</li>{" "}
        </Link>
        <Link to={"/contact"}>
          {" "}
          <li>Contact</li>{" "}
        </Link>
      </div>
    </div>
  );
}

export default Nav;
