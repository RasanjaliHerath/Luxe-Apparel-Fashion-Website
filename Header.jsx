import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { ArrowRight, Play } from "lucide-react";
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
      name: "Women",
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
      name: "Men",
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


    const handleExploreClick = () => {
    navigate("/LuxeStory");
  };
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo + Navigation Group */}
          <div className="flex items-center gap-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-400 rounded-md flex items-center justify-center">
                <span className="text-black font-bold text-lg">L</span>
              </div>
              <span className="text-2xl font-bold text-black tracking-wide">
                LUXE
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10 relative">
              <Link
                to="/"
                className="text-black hover:text-amber-600 transition-colors duration-300 font-medium text-base"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-black hover:text-amber-600 transition-colors duration-300 font-medium text-base"
              >
                About Us
              </Link>

              {/* Clothing Mega Menu */}
              <div
                className="relative"
                onMouseEnter={() => setDesktopOpen(true)}
                onMouseLeave={() => setDesktopOpen(false)}
              >
                <Link
                to="/clothing"
                className="text-black hover:text-amber-600 transition-colors duration-300 font-medium text-base"
              >    Clothing
              </Link>

                {desktopOpen && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 shadow-lg rounded-md p-6 flex gap-8">
                    {clothingCategories.map((cat) => (
                      <div key={cat.name} className="min-w-[160px]">
                        <Link
                          to={cat.path}
                          className="block font-semibold text-amber-500 hover:text-amber-600 mb-2"
                        >
                          {cat.name}
                        </Link>
                        <ul className="space-y-1">
                          {cat.subcategories.map((sub) => (
                            <li key={sub.name}>
                              <Link
                                to={sub.path}
                                className="block text-sm text-gray-700 hover:text-amber-600"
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
                className="text-black hover:text-amber-600 transition-colors duration-300 font-medium text-base"
              >
                Footwear
              </Link>
              <Link
                to="/accessories"
                className="text-black hover:text-amber-600 transition-colors duration-300 font-medium text-base"
              >
                Accessories
              </Link>
              <Link
                to="/testimonial"
                className="text-black hover:text-amber-600 transition-colors duration-300 font-medium text-base"
              >
                Testimonial
              </Link>
              <Link
                to="/contact"
                className="text-black hover:text-amber-600 transition-colors duration-300 font-medium text-base"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Desktop "New Arrival" label */}
          {/* <div className="hidden lg:flex items-center flex-1 justify-center">
            <span className="text-amber-600 font-semibold text-lg select-none">
              New Arrival
            </span>
          </div> */}
          <div className="flex flex-col sm:flex-row gap-6">
            {/* <Button
              onClick={handleExploreClick}
              className="bg-yellow-400 text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-500 transition"
            >
              <span>Explore Collection</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button> */}
<Button
  onClick={handleExploreClick}
  variant="outline"
  className="bg-yellow-300 !text-black px-8 py-4 text-lg font-semibold hover:bg-yellow-400 hover:!text-black transition"
>
  <Play className="mr-2 h-5 w-5" />
  Watch Luxe Story
</Button>



          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              className="p-2 rounded-md text-black hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <nav className="lg:hidden bg-white/95 backdrop-blur-sm border-t border-gray-100">
          <div className="px-4 py-4 flex flex-col space-y-3">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-black hover:text-amber-600 font-medium text-base"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-black hover:text-amber-600 font-medium text-base"
            >
              About Us
            </Link>

            {/* Mobile Clothing Menu */}
           <div>
  <div className="flex justify-between items-center w-full text-black font-medium text-base">
    {/* Main Clothing link */}
    <Link
      to="/clothing"
      onClick={() => setMobileMenuOpen(false)}
      className="hover:text-amber-600"
    >
      Clothing
    </Link>

    {/* Arrow button to toggle submenu */}
    <button
      onClick={() => {
        setMobileClothingOpen(!mobileClothingOpen);
        setMobileSubMenuOpen(null);
      }}
      aria-label={mobileClothingOpen ? "Collapse clothing subcategories" : "Expand clothing subcategories"}
      className="hover:text-amber-600 text-black font-medium text-base"
    >
      {mobileClothingOpen ? "▲" : "▼"}
    </button>
  </div>

  {mobileClothingOpen && (
    <ul className="pl-4 mt-2 flex flex-col space-y-2">
      {clothingCategories.map((cat) => (
        <li key={cat.name}>
          <div className="flex justify-between items-center w-full">
            {/* Main category link */}
            <Link
              to={cat.path}
              onClick={() => setMobileMenuOpen(false)}
              className="text-black hover:text-amber-600 font-medium text-base"
            >
              {cat.name}
            </Link>

            {/* Submenu toggle button */}
            <button
              onClick={() =>
                setMobileSubMenuOpen(mobileSubMenuOpen === cat.name ? null : cat.name)
              }
              aria-label={
                mobileSubMenuOpen === cat.name
                  ? `Collapse ${cat.name} subcategories`
                  : `Expand ${cat.name} subcategories`
              }
              className="hover:text-amber-600 text-black font-medium text-base"
            >
              {mobileSubMenuOpen === cat.name ? "▲" : "▼"}
            </button>
          </div>

          {mobileSubMenuOpen === cat.name && cat.subcategories.length > 0 && (
            <ul className="pl-4 mt-1 flex flex-col space-y-1">
              {cat.subcategories.map((sub) => (
                <li key={sub.name}>
                  <Link
                    to={sub.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-black hover:text-amber-600 font-normal text-sm"
                  >
                    {sub.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  )}
</div>

            <Link
              to="/footwear"
              onClick={() => setMobileMenuOpen(false)}
              className="text-black hover:text-amber-600 font-medium text-base"
            >
              Footwear
            </Link>
            <Link
              to="/accessories"
              onClick={() => setMobileMenuOpen(false)}
              className="text-black hover:text-amber-600 font-medium text-base"
            >
              Accessories
            </Link>
            <Link
              to="/testimonial"
              onClick={() => setMobileMenuOpen(false)}
              className="text-black hover:text-amber-600 font-medium text-base"
            >
              Testimonial
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-black hover:text-amber-600 font-medium text-base"
            >
              Contact
            </Link>

            {/* <div className="mt-4 text-center">
              <span className="text-amber-600 font-semibold text-lg select-none">
                New Arrival
              </span>
            </div> */}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
