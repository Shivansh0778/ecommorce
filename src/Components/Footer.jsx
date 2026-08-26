import React from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook.png";
import twitter from "../assets/twitter.png";

const Footer = () => {
  return (
    <>
      <div className="bg-neutral-800 h-100 text-white pt-16 pl-20 ">
        <div className="flex w-330 gap-22">
          <div>
            <h1 className="text-4xl">Shop</h1>
            {/* <div className="font-light text-xl flex flex-col gap-4 pt-7.5">
              <Link to="/winterWear">Winter Apparel</Link>
              <Link to="/summerWear">Summer Apparel</Link>
              <Link to="/partyWear">Party Wear</Link>
            </div> */}

            <div className="font-light text-xl flex flex-col gap-4 pt-7.5">
              <Link
                to="/winterWear"
                className="relative w-fit after:absolute after:left-1/2 after:-bottom-1 after:h-px after:w-0 after:-translate-x-1/2 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                Winter Apparel
              </Link>

              <Link
                to="/summerWear"
                className="relative w-fit after:absolute after:left-1/2 after:-bottom-1 after:h-px after:w-0 after:-translate-x-1/2 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                Summer Apparel
              </Link>

              <Link
                to="/partyWear"
                className="relative w-fit after:absolute after:left-1/2 after:-bottom-1 after:h-px after:w-0 after:-translate-x-1/2 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
              >
                Party Wear
              </Link>
            </div>
          </div>
          <div className="flex flex-col">
            <div>
              <h1 className="text-4xl">Quick Links</h1>
              {/* <div className="font-light text-xl flex flex-col gap-4 pt-7.5">
                <HashLink smooth to="/#home">
                  Home
                </HashLink>

                <HashLink smooth to="/#about">
                  About
                </HashLink>

                <HashLink smooth to="/#contact">
                  Contact
                </HashLink>
              </div> */}
              <div className="font-light text-xl flex flex-col gap-4 pt-7.5">
                <HashLink
                  smooth
                  to="/#home"
                  className="relative w-fit after:absolute after:left-1/2 after:-bottom-1 after:h-px after:w-0 after:-translate-x-1/2 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                >
                  Home
                </HashLink>

                <HashLink
                  smooth
                  to="/#about"
                  className="relative w-fit after:absolute after:left-1/2 after:-bottom-1 after:h-px after:w-0 after:-translate-x-1/2 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                >
                  About
                </HashLink>

                <HashLink
                  smooth
                  to="/#contact"
                  className="relative w-fit after:absolute after:left-1/2 after:-bottom-1 after:h-px after:w-0 after:-translate-x-1/2 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                >
                  Contact
                </HashLink>
              </div>
            </div>
          </div>
          <div className=" w-180 h-75 pl-80 flex flex-col gap-3.5 ">
            <h1 className="text-5xl font-medium italic">ShopEase</h1>
            <h1 className="font-light text-2xl">
              Wear Your Confidence, Style Without Limits.
            </h1>
            <input
              type="email"
              className="mt-4 w-102 h-12 bg-neutral-800 rounded-xl px-4 text-white placeholder:text-neutral-400 outline-none border focus:bg-neutral-700 border-white transition duration-300"
              placeholder="Enter Your Email"
            />

            <div className="flex gap-20 mt-8">
              <a href="https://instagram.com" target="_blank">
                <img className="w-10" src={instagram} alt="" />
              </a>

              <a className="w-10" href="https://facebook.com" target="_blank">
                <img src={facebook} alt="" />
              </a>

              <a className="w-10" href="https://twitter.com" target="_blank">
                <img src={twitter} alt="" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-1 font-light italic flex justify-between">
          <h2>© 2026 ShopEase | Maintained by Shivansh </h2>
          <h2 className="pr-12">All Right Reserved</h2>
        </div>
      </div>
    </>
  );
};

export default Footer;
