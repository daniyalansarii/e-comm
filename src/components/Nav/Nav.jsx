import React from "react";
import { FcShop } from "react-icons/fc";
import { CiSearch } from "react-icons/ci";
import { IoMdCart } from "react-icons/io";
import "./Nav.css";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
function Nav() {
  let items = useSelector((state) => state);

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
        <form className="search-box">
          <input type="text" placeholder="Search Items" />
          <button>
            <CiSearch />
          </button>
        </form>
       <Link to={'/cart'}> <div className="cart-box">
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
