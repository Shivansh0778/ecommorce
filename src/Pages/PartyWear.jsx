import React from "react";
import Navbar from "../Components/Navbar";
import CardList from "../Components/CardList";
import { partywearCards } from "../Data/Data2";
import CardList2 from "../Components/CardList2";

const PartyWear = () => {
  const partywearCategories = [
    "All",
    "Dresses & Gowns",
    "Blazers & Suites",
    "Ethnic Wear",
    "Footwear",
  ];

  const partyCategoryMap = {
    dresses: "Dresses & Gowns",
    blazers: "Blazers & Suites",
    ethnic: "Ethnic Wear",
    footwear: "Footwear",
  };
  return (
    <>
      <Navbar />
      <CardList2
        cards2={partywearCards}
        categories={partywearCategories}
        categoryMap={partyCategoryMap}
      />
    </>
  );
};

export default PartyWear;
