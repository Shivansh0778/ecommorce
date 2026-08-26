import React, { useState } from "react";
import logo from "../assets/logo.png";
import { ShoppingCart, Search } from "lucide-react";
import { HashLink } from "react-router-hash-link";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = ({ showSearch = true }) => {
  const navigate = useNavigate();

  // Get cart items from Redux
  const cartItems = useSelector((state) => state.cart.items);

  // Calculate cart count
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0,
  );

  // Search state
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // ==========================================
  // ALL SEARCHABLE CATEGORIES
  // ==========================================

  const categories = [
    // =========================
    // WINTER
    // =========================
    {
      name: "Winter Apparel",
      path: "/winterWear#all",
    },
    {
      name: "Upper Wear",
      path: "/winterWear#upper-wear",
    },
    {
      name: "Inner Wear",
      path: "/winterWear#inner-wear",
    },
    {
      name: "Jackets & Hoodies",
      path: "/winterWear#jackets-hoodies",
    },
    {
      name: "Accessories",
      path: "/winterWear#accessories",
    },

    // =========================
    // SUMMER
    // =========================
    {
      name: "Summer Apparel",
      path: "/summerWear#all",
    },
    {
      name: "T-shirts",
      path: "/summerWear#t-shirts",
    },
    {
      name: "Trousers",
      path: "/summerWear#trousers",
    },
    {
      name: "Shirts",
      path: "/summerWear#shirts",
    },
    {
      name: "Sunglasses",
      path: "/summerWear#sunglasses",
    },

    // =========================
    // PARTY WEAR
    // =========================
    {
      name: "Party Wear",
      path: "/partyWear#all",
    },
    {
      name: "Dresses & Gowns",
      path: "/partyWear#dresses-gowns",
    },
    {
      name: "Blazers & Suites",
      path: "/partyWear#blazers-suites",
    },
    {
      name: "Ethnic Wear",
      path: "/partyWear#ethnic-wear",
    },
    {
      name: "Footwear",
      path: "/partyWear#footwear",
    },
  ];

  // ==========================================
  // FILTER SEARCH RESULTS
  // ==========================================

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase()),
  );

  // ==========================================
  // WHEN USER CLICKS A CATEGORY
  // ==========================================

  const handleCategoryClick = (category) => {
    setSearch("");
    setShowSuggestions(false);

    navigate(category.path);
  };

  return (
    <div className="sticky top-0 z-[100] bg-neutral-800 h-20 flex items-center">
      <div className="w-full flex items-center justify-between pl-12">
        {/* =========================
            LOGO
        ========================= */}

        <Link to="/">
          <img className="h-10 ml-8" src={logo} alt="Logo" />
        </Link>

        {/* =========================
            SEARCH
        ========================= */}

        {showSearch && (
          <div className="relative w-90 ml-100 z-[101]">
            {/* Search Icon */}

            <Search
              size={22}
              color="white"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10"
            />

            {/* Search Input */}

            <input
              type="text"
              placeholder="Search by category"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => {
                if (search) {
                  setShowSuggestions(true);
                }
              }}
              className="w-full h-10 bg-neutral-900 rounded-full pl-12 pr-4 outline-none text-white placeholder-gray-300"
            />

            {/* =========================
                RECOMMENDATIONS
            ========================= */}

            {showSuggestions && search && filteredCategories.length > 0 && (
              <div
                className="absolute top-12 left-0 w-full
                             bg-neutral-900 rounded-lg
                             shadow-2xl overflow-hidden
                             z-[999]"
              >
                {/* Heading */}

                <p className="text-gray-400 text-sm px-4 py-2 border-b border-neutral-700">
                  Categories
                </p>

                {/* Categories */}

                {filteredCategories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => handleCategoryClick(category)}
                    className="w-full text-left px-4 py-3
                                 text-white hover:bg-neutral-700
                                 cursor-pointer transition"
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            )}

            {/* =========================
                NO RESULT
            ========================= */}

            {showSuggestions && search && filteredCategories.length === 0 && (
              <div
                className="absolute top-12 left-0 w-full
                             bg-neutral-900 rounded-lg
                             shadow-2xl z-[999]"
              >
                <p className="text-gray-400 px-4 py-3">No category found</p>
              </div>
            )}
          </div>
        )}

        {/* =========================
            NAVIGATION
        ========================= */}

        <div className="text-white flex text-xl gap-10 pl-20 text-center">
          <HashLink smooth to="/#home">
            Home
          </HashLink>

          <HashLink smooth to="/#about">
            About
          </HashLink>

          <HashLink smooth to="/#contact">
            Contact
          </HashLink>
        </div>

        {/* =========================
            CART
        ========================= */}

        <Link
          to="/cart"
          className="relative flex justify-center items-center pr-9 gap-3 cursor-pointer"
        >
          <ShoppingCart color="white" size={30} />

          <h1 className="text-white font-medium text-xl">Cart</h1>

          {/* Cart Count */}

          {cartCount > 0 && (
            <span
              className="absolute -top-3 right-4
                         bg-red-500 text-white
                         text-xs font-bold
                         w-5 h-5 rounded-full
                         flex items-center justify-center"
            >
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
