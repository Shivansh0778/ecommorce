// const Card2 = ({ title, img, price }) => {
//   return (
//     <div
//       className="mt-2 bg-neutral-300 rounded-2xl shadow-xl flex flex-col transition-all duration-200
//                  hover:-translate-y-1 hover:shadow-2xl p-3"
//     >
//       <div>
//         <div>
//           <img
//             className="h-70 w-50 object-cover rounded-2xl"
//             src={img}
//             alt=""
//           />
//         </div>
//       </div>
//       <div className="mt-2">
//         <h1 className="text-xl font-medium">{title}</h1>
//         <h2>{price}</h2>
//       </div>
//     </div>
//   );
// };

// export default Card2;

import { useDispatch } from "react-redux";
import { addToCart } from "../Features/Cart/cartSlice";

const Card2 = ({ id, title, img, price }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id,
        title,
        img,
        price,
      }),
    );
  };

  return (
    <div className="mt-2 bg-neutral-300 rounded-2xl shadow-xl flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl p-3">
      <img
        className="h-70 w-50 object-cover rounded-2xl"
        src={img}
        alt={title}
      />

      <div className="mt-2">
        <h1 className="text-xl font-medium">{title}</h1>
        <h2>{price}</h2>

        <button
          onClick={handleAddToCart}
          className="mt-2 bg-black text-white px-4 py-2 rounded-lg"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Card2;
