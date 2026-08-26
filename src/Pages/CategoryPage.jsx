import React from "react";
import Category from "../Components/Category";
import ImageSlider from "../Components/ImageSlider";
import Navbar from "../Components/Navbar";

const CategoryPage = () => {
  return (
    <div>
      <Navbar />
      <ImageSlider />
      <Category />
    </div>
  );
};

export default CategoryPage;
