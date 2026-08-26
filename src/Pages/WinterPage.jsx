import React from "react";
import Navbar from "../Components/Navbar";
import CardList2 from "../Components/CardList2";
import { winterCards } from "../Data/Data2";

const WinterPage = () => {
  const winterCategories = [
    "All",
    "Upper Wear",
    "Inner Wear",
    "Jackets & Hoodies",
    "Accessories",
  ];

  const winterCategoryMap = {
    "upper-wear": "Upper Wear",
    "inner-wear": "Inner Wear",
    "jackets-hoodies": "Jackets & Hoodies",
    accessories: "Accessories",
  };

  return (
    <>
      <Navbar />
      <CardList2
        cards2={winterCards}
        categories={winterCategories}
        categoryMap={winterCategoryMap}
      />
    </>
  );
};

export default WinterPage;
