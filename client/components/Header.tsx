import { Search, ShoppingCart, User, ChevronDown, X, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [showBanner, setShowBanner] = useState(true);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <header className="w-full">
      {/* Top Banner */}
      {showBanner && (
        <div className="bg-black text-white py-2 px-4 md:px-20 relative">
          <p className="text-center text-xs md:text-sm">
            Sign up and get 20% off to your first order.{" "}
            <button className="underline font-medium">Sign Up Now</button>
          </p>
          <button
            onClick={() => setShowBanner(false)}
            className="absolute right-4 md:right-20 top-1/2 -translate-y-1/2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Main Header */}
      <div className="border-b border-gray-200">
        <div className="max-w-[1440px] mx-auto px-2 md:px-20 py-2 md:py-6">
          <div className="flex items-center justify-between gap-4 md:gap-10">
            {/* Logo */}
            <Link to="/" className="font-['Integral_CF'] text-2xl md:text-[32px] font-bold">
              SHOP.CO
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to = "/apparel">APPAREL</Link>
              <Link to = "/business-needs">BUSINESS NEEDS</Link>
              <Link to = "/gifting">GIFTING</Link>
              <Link to = "/stationery">STATIONERY</Link>
              <Link to = "/drink-wave">DRINK WAVE</Link>
              
            </nav>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-[360px]">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="w-full bg-[#F0F0F0] rounded-full py-3 pl-12 pr-4 text-base placeholder:text-black/40"
                />
              </div>
            </div>

           
          </div>

          {/* Mobile Search */}
          <div className="md:hidden mt-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full bg-[#F0F0F0] rounded-full py-3 pl-12 pr-4 text-base placeholder:text-black/40"
              />
            </div>
          </div>

          {/* Mobile Menu */}
          {showMobileMenu && (
            <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
              <div className="flex flex-col gap-4">
                <button className="flex items-center justify-between text-base">
                  Shop
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  className="text-base"
                  onClick={() => {
                    const el = document.getElementById("on-sale");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    setShowMobileMenu(false);
                  }}
                >
                  On Sale
                </button>
                <button
                  className="text-base"
                  onClick={() => {
                    const el = document.getElementById("apparel");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    setShowMobileMenu(false);
                  }}
                >
                  New Arrivals
                </button>
                <button
                  className="text-base"
                  onClick={() => {
                    const el = document.getElementById("brands");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    setShowMobileMenu(false);
                  }}
                >
                  Brands
                </button>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
