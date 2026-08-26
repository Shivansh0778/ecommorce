import { Link } from "react-router-dom";

const Card = ({ title, description, images, link, path }) => {
  return (
    <>
      <div
        className="bg-neutral-100 w-96 p-8 rounded-xl shadow-xl flex flex-col transition-all duration-200
                 hover:-translate-y-1 hover:shadow-2xl"
      >
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="mt-3 text-gray-500">{description}</p>
        <div className="flex flex-wrap mt-5 flex-1 ">
          {images.map((item, index) => (
            <div key={index} className="w-1/2 p-2">
              <Link to={item.path} >
              <div className="relative overflow-hidden rounded-lg group">
                <img
                  src={item.img}
                  alt={item.text}
                  className="w-full h-40 object-cover
                 transition-transform duration-300
                 group-hover:scale-110"
                 
                />

                <div
                  className="absolute inset-0 bg-black/40
                 opacity-0
                 group-hover:opacity-100
                 transition-opacity duration-300
                 flex items-center justify-center"
                >
                  <span className="text-white font-semibold">{item.text}</span>
                </div>
              </div>
              </Link>
            </div>

          ))}
        </div>
        <Link to={path} className="mt-3 text-blue-600">
          {link}
        </Link>
      </div>
    </>
  );
};

export default Card;
