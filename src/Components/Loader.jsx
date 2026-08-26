import { useEffect, useState } from "react";

const messages = ["Discover", "Discover Your Style", "Welcome"];

const Loader = () => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    if (index >= messages.length - 1) return;

    const timer = setTimeout(() => {
      setFade(false);

      setTimeout(() => {
        setIndex((prev) => prev + 1);
        setFade(true);
      }, 600);
    }, 1200);

    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-white">
      <h1 className="text-5xl font-bold tracking-[0.3em] mb-8">
        MODERN CLOTHING
      </h1>

      <p
        className={`text-xl text-neutral-500 transition-opacity duration-700 ${
          fade ? "opacity-100" : "opacity-0"
        }`}
      >
        {messages[index]}
      </p>
    </div>
  );
};

export default Loader;
