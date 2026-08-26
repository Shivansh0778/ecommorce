// import React, { useState } from "react";
// import Card2 from "./Card2";

// const CardList2 = ({ cards2, categories, categoryMap }) => {
//   // Get category from URL hash
//   // Example: /winterWear#upper-wear
//   const hash = window.location.hash.substring(1);

//   // Convert URL hash into actual category name
//   const initialCategory = categoryMap[hash] || "All";

//   const [selectedCategory, setSelectedCategory] = useState(initialCategory);

//   const filteredCards =
//     selectedCategory === "All"
//       ? cards2
//       : cards2.filter((card) => card.category === selectedCategory);

//   return (
//     <>
//       {/* Category Navigation */}
//       <div className="flex justify-center items-center gap-12 py-5 text-2xl font-semibold">
//         {categories.map((category) => (
//           <button
//             key={category}
//             onClick={() => setSelectedCategory(category)}
//             className={`relative cursor-pointer pb-2 transition-all duration-300 hover:text-blue-600
//               after:absolute after:bottom-0 after:left-1/2 after:h-0.5
//               after:-translate-x-1/2 after:bg-neutral-500
//               after:transition-all after:duration-300
//               ${selectedCategory === category ? "after:w-full" : "after:w-0"}
//             `}
//           >
//             {category}
//           </button>
//         ))}
//       </div>

//       {/* Cards */}
//       <div className="flex flex-wrap gap-5 px-15 pb-5">
//         {filteredCards.map((card) => (
//           <Card2
//             key={card.id}
//             id={card.id}
//             img={card.img}
//             title={card.title}
//             price={card.price}
//           />
//         ))}
//       </div>
//     </>
//   );
// };

// export default CardList2;

import React, { useState } from "react";
import Card2 from "./Card2";
import { useLocation } from "react-router-dom";

const CardList2 = ({ cards2, categories, categoryMap }) => {
  // Get current URL
  const location = useLocation();

  // Get hash
  // Example:
  // /summerWear#t-shirts
  //
  // location.hash = "#t-shirts"

  const hash = location.hash.substring(1);

  // Convert hash to actual category
  //
  // "t-shirts"
  //      ↓
  // "T-shirts"

  const initialCategory = categoryMap[hash] || "All";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  // Filter products
  const filteredCards =
    selectedCategory === "All"
      ? cards2
      : cards2.filter((card) => card.category === selectedCategory);

  return (
    <>
      {/* =========================
          CATEGORY NAVIGATION
      ========================= */}

      <div className="flex justify-center items-center gap-12 py-5 text-2xl font-semibold">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`relative cursor-pointer pb-2
              transition-all duration-300
              hover:text-blue-600

              after:absolute
              after:bottom-0
              after:left-1/2
              after:h-0.5
              after:-translate-x-1/2
              after:bg-neutral-500
              after:transition-all
              after:duration-300

              ${selectedCategory === category ? "after:w-full" : "after:w-0"}
            `}
          >
            {category}
          </button>
        ))}
      </div>

      {/* =========================
          PRODUCT CARDS
      ========================= */}

      <div className="flex flex-wrap gap-5 px-15 pb-5">
        {filteredCards.map((card) => (
          <Card2
            key={card.id}
            id={card.id}
            img={card.img}
            title={card.title}
            price={card.price}
          />
        ))}
      </div>
    </>
  );
};

export default CardList2;
