import React from "react";

import CardList from "./CardList";
import { cards } from "../Data/Data";

const Category = () => {
  return (
    <div>
      <CardList
        cards={cards.slice(1, 4)}
        className="mt-12 absolute top-1/2 z-10 left-20 -translate-y-1/2 flex flex-wrap justify-between w-[90%]"
      />
    </div>
  );
};

export default Category;
