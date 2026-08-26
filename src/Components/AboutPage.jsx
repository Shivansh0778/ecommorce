import React from "react";
import video from "../assets/video.mp4";
import { Link } from "react-router-dom";
import doublequotes from "../assets/double-quotes.png";
import Shivansh from "../assets/Shivansh.png";
import linkedin from "../assets/linkedin.png";
import github from "../assets/github.png";

const AboutPage = () => {
  return (
    <section className="pl-30 py-25 pr-20">
      <div className="flex items-center gap-30">
        {/* Left Side - Video */}
        <div className="w-350">
          <video
            className="w-full h-[500px] object-cover rounded-2xl"
            autoPlay
            loop
            muted
            playsInline
            src={video}
          ></video>
        </div>

        {/* Right Side - Content */}
        <div className="w-200">
          <p className="uppercase tracking-[4px] text-gray-500 font-semibold mb-3">
            About Us
          </p>

          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to ShopEase
          </h2>

          <h3 className="text-2xl text-gray-700 font-medium mb-6">
            Style Meets Simplicity.
          </h3>

          <p className="text-gray-600 leading-8 mb-5">
            At ShopEase, we believe shopping should be effortless, enjoyable,
            and inspiring. Our collections are thoughtfully selected to bring
            together quality, comfort, and the latest trends for every style and
            occasion.
          </p>

          <p className="text-gray-600 leading-8 mb-8">
            Whether you're refreshing your wardrobe or searching for everyday
            essentials, ShopEase is here to help you find pieces you'll love to
            wear.
          </p>

          <Link to="/category">
            <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-neutral-600 transition">
              Explore Collection
            </button>
          </Link>
        </div>
      </div>
      <div className="flex flex-col items-center mt-20">
        <div className="pr-55">
          <h1 className="mt-5 text-3xl font-medium">Founder's Note</h1>
          <h2 className="text-neutral-600">Welcome to our store.</h2>
        </div>

        <div className="mt-5 w-110 h-114 bg-neutral-200 rounded-3xl">
          <img className="h-20" src={doublequotes} alt="" />
          <p className="pl-10 pr-10">
            We created this brand with a simple idea: shopping should feel
            effortless, inspiring, and personal. Every product you see here is
            carefully selected with quality, style, and everyday needs in mind.
            We’re not just building an e-commerce website—we’re building a place
            where you can discover products you genuinely love and enjoy a
            smooth experience from browsing to checkout. Thank you for being
            part of our journey. We’re excited to grow with you and continue
            bringing you products worth choosing.
            <div className="bg-white w-56 h-25 ml-48 rounded-3xl mt-8 pt-3 pl-3 flex gap-5">
              <div className="flex flex-col gap-3">
                <p>Shivansh Sharma </p>
                <div className="flex items-center gap-4">
                  <a
                    href="https://www.linkedin.com/in/shivansh-sharma-6a4291250"
                    target="_blank"
                  >
                    <img className="h-5 w-5" src={linkedin} alt="" />
                  </a>
                  <a href="https://github.com/Shivansh0778" target="_blank">
                    <img className="h-5 w-5" src={github} alt="" />
                  </a>
                </div>
              </div>

              <div className="rounded-full bg-amber-100 h-13 w-13 overflow-hidden">
                <img
                  className="h-full w-full object-cover "
                  src={Shivansh}
                  alt=""
                />
              </div>
            </div>
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
