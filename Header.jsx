import { useState } from "react";
import { Menu, X, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileClothingOpen, setMobileClothingOpen] = useState(false);
  const [mobileSubMenuOpen, setMobileSubMenuOpen] = useState(null);
  const [desktopOpen, setDesktopOpen] = useState(false);
  const navigate = useNavigate();

  const clothingCategories = [
    {
      name: "Kids",
      path: "/kids",
      subcategories: [
        { name: "Boys Apparel", path: "/boys" },
        { name: "Girls Apparel", path: "/girls" },
        { name: "Unisex Apparel", path: "/k-unisex" },
        { name: "Baby Boy Apparel", path: "/baby-boy" },
        { name: "Baby Girl Apparel", path: "/baby-girl" },
      ],
    },
    {
      name: "Ladies",
      path: "/women",
      subcategories: [
        { name: "Casualwear", path: "/w-casual" },
        { name: "Formalwear", path: "/w-formal" },
        { name: "Lingerie", path: "/w-lingerie" },
        { name: "Nightwear", path: "/w-nightwear" },
        { name: "Swim & Beachwear", path: "/w-swimBeachwear" },
      ],
    },
    {
      name: "Gents",
      path: "/men",
      subcategories: [
        { name: "Casualwear", path: "/m-casual" },
        { name: "Formalwear", path: "/m-formal" },
        { name: "Underwear & Socks", path: "/m-us" },
      ],
    },
    {
      name: "Unisex",
      path: "/unisex",
      subcategories: [
        { name: "Tops", path: "/unisex-tops" },
        { name: "Bottoms", path: "/unisex-bottoms" },
      ],
    },
  ];

  const handleExploreClick = () => navigate("/LuxeStory");

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#CFAF80]">
      {/* Top Row: Logo & Name Centered */}
      <div className="container mx-auto flex justify-center items-center h-16 border-b border-[#CFAF80]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#CFAF80] rounded-md flex items-center justify-center border border-[#CFAF80]">
            <span className="text-black font-bold text-lg">L</span>
          </div>
          <span className="text-2xl font-bold text-black tracking-wide">
            LUXE
          </span>
        </div>
      </div>

      {/* Bottom Row: Centered Navigation */}
      <div className="container mx-auto flex justify-center items-center h-14 px-4 sm:px-6 lg:px-8 gap-8">
        {/* Left Nav */}
        <div className="flex items-center gap-4">
          {["Home", "About", "Testimonial", "Contact"].map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="text-black hover:text-[#CFAF80] transition-colors duration-300 font-medium text-base"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Center: Watch Luxe Story */}
        <Button
          onClick={handleExploreClick}
          variant="outline"
          className="bg-[#CFAF80] text-black px-6 py-2 text-base font-semibold hover:bg-[#B8835E] hover:text-white transition"
        >
          <Play className="mr-2 h-4 w-4" /> Watch Luxe Story
        </Button>

        {/* Right Nav */}
        <div className="flex items-center gap-4 relative">
          {/* Clothing Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setDesktopOpen(true)}
            onMouseLeave={() => setDesktopOpen(false)}
          >
            <Link
              to="/clothing"
              className="text-black hover:text-[#CFAF80] transition-colors duration-300 font-medium text-base"
            >
              Clothing
            </Link>

            {desktopOpen && (
              <div className="absolute top-full left-0 mt-0 bg-white border border-[#CFAF80] shadow-md rounded-md p-4 flex gap-4 z-50">
                {clothingCategories.map((cat) => (
                  <div key={cat.name} className="min-w-[160px]">
                    <Link
                      to={cat.path}
                      className="block font-semibold text-[#333333] hover:text-[#CFAF80] mb-2"
                    >
                      {cat.name}
                    </Link>
                    <ul className="space-y-1">
                      {cat.subcategories.map((sub) => (
                        <li key={sub.name}>
                          <Link
                            to={sub.path}
                            className="block text-sm text-[#555555] hover:text-[#CFAF80]"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/footwear"
            className="text-black hover:text-[#CFAF80] transition-colors duration-300 font-medium text-base"
          >
            Footwear
          </Link>
          <Link
            to="/accessories"
            className="text-black hover:text-[#CFAF80] transition-colors duration-300 font-medium text-base"
          >
            Accessories
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
