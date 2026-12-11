import React from "react";
import { Link ,Outlet } from "react-router-dom";

export default function Product() {
  return (
    <div>
      <Link to="/product/men">men</Link>
      <Link to="/product/women">women</Link>
      <h1>Product</h1>
        <Outlet />
    </div>
  );
}
