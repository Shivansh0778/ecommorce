import React from "react";
import { Link } from "react-router-dom";
import CardList from "./CardList";
import { cards } from "../Data/Data";
import HeroImage from "../assets/HeroImage.png";

const HeroPage = () => {
  return (
    <section className="relative w-full h-[740px] overflow-hidden">
      {/* Background */}
      <img
        src={HeroImage}
        alt="Fashion Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />
    

      {/* Overlay */}
      <div className="absolute inset-0 "></div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-10 flex items-center justify-between">
        {/* Featured Card */}
        <div className="w-[380px]">
          <CardList
            cards={cards.slice(0, 1)}
            className="shadow-2xl hover:-translate-y-2 transition-all duration-500"
          />
        </div>

        {/* Hero Text */}
        <div className="max-w-xl text-white text-shadow">
          <p className="uppercase tracking-[0.45em] text-sm text-neutral-300 mb-5">
            NEW COLLECTION
          </p>

          <h1 className="text-6xl font-bold leading-tight mb-6 font-['Playfair_Display']">
            Elevate <br />
            Your Style
          </h1>

          <p className="text-lg leading-8 text-neutral-200 mb-10">
            Discover timeless fashion curated for every season. From everyday
            essentials to statement pieces that blend comfort, elegance, and
            confidence.
          </p>

          <Link
            to="/category"
            className="inline-flex items-center gap-3 text-lg font-semibold border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all duration-300"
          >
            Shop Now
            <span className="text-xl">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroPage;


// import React from "react";
// import { Link } from "react-router-dom";
// import CardList from "./CardList";
// import { cards } from "../Data/Data";
// import HeroImage from "../assets/HeroImage.png";
// import heroVid from "../assets/heroVid.mp4"

// const HeroPage = () => {
//   return (
//     <section className="relative w-full h-[740px] overflow-hidden">
//       {/* Background */}
//       {/* <img
//         src={HeroImage}
//         alt="Fashion Hero"
//         className="absolute inset-0 w-full h-full object-cover"
//       /> */}
//       <video
//                   className="absolute inset-0 w-full h-full object-cover"
//                   autoPlay
//                   loop
//                   muted
//                   playsInline
//                   src={heroVid}
//                 ></video>

//       {/* Overlay */}
//       <div className="absolute inset-0 "></div>

//       {/* Content */}
//       <div className="relative h-full max-w-7xl mx-auto px-10 flex items-center justify-between">
//         {/* Hero Text */}
//         <div className="max-w-xl text-black">
//           <p className="uppercase tracking-[0.45em] text-xl  mb-5">
//             NEW COLLECTION
//           </p>

//           <h1 className="text-6xl font-bold leading-tight mb-6 font-['Playfair_Display']">
//             Elevate <br />
//             Your Style
//           </h1>

//           <p className="text-xl  text-black mb-10">
//             Discover timeless fashion curated for every season. From everyday
//             essentials to statement pieces that blend comfort, elegance, and
//             confidence.
//           </p>

//           <Link
//             to="/category"
//             className="inline-flex items-center gap-3 text-lg font-semibold bg-white border border-black px-8 py-4 rounded-full hover:bg-black hover:text-white transition-all duration-300"
//           >
//             Shop Now
//             <span className="text-xl">→</span>
//           </Link>
//         </div>
//         {/* Featured Card */}
//         <div className="w-[380px]">
//           <CardList
//             cards={cards.slice(0, 1)}
//             className="shadow-2xl hover:-translate-y-2 transition-all duration-500"
//           />
//         </div>

        
//       </div>
//     </section>
//   );
// };

// export default HeroPage;
