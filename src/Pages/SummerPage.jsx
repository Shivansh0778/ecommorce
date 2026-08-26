import React from "react";
import Navbar from "../Components/Navbar";
import CardList2 from "../Components/CardList2";
import { summerCards } from "../Data/Data2";

const SummerPage = () => {
  const summerCategories = [
    "All",
    "T-shirts",
    "Trousers",
    "Shirts",
    "Sunglasses",
  ];

  const summerCategoryMap = {
  "t-shirts": "T-shirts",
  trousers: "Trousers",
  shirts: "Shirts",
  sunglasses: "Sunglasses",
};

  return (
    <>
      <div>
        <Navbar />
        <CardList2 cards2={summerCards} categories={summerCategories} categoryMap={summerCategoryMap}/>
      </div>
    </>
  );
};

export default SummerPage;
