import React from "react";

// Import your brand logo images in WebP format (place webp files inside src/assets/logos/)
import ZaraLogo from '../assets/logos/ZARA.webp';
import HMLogo from '../assets/logos/H&M.webp';
import UniqloLogo from '../assets/logos/UNIQLO.webp';
import HugoBossLogo from '../assets/logos/HUGO_BOSS.webp';
import LevisLogo from '../assets/logos/LEVIS.webp';
import CosLogo from '../assets/logos/COS.webp';
import RolexLogo from '../assets/logos/Rolex.webp';
import MassimoDuttiLogo from '../assets/logos/MASSIMO_DUTTI.webp';
import ValentinoLogo from '../assets/logos/VALENTINO.webp';
import CartersLogo from '../assets/logos/CARTERS.webp';
import NextLogo from '../assets/logos/NEXT.webp';
import GapLogo from '../assets/logos/GAP.webp';
import SpeedoLogo from '../assets/logos/SPEEDO.webp';
import MarksSpencerLogo from '../assets/logos/MARKS_SPENCER.webp';
import MothercareLogo from '../assets/logos/MOTHERCARE.webp';
import PrimarkLogo from '../assets/logos/PRIMARK.webp';
import HanesLogo from '../assets/logos/HANES.webp';
import NorthFaceLogo from '../assets/logos/THE_NORTH_FACE.webp';
import MangoLogo from '../assets/logos/MANGO.webp';
import OldNavyLogo from '../assets/logos/OLD_NAVY.webp';
import PUMALogo from '../assets/logos/PUMA.webp';
import NIKELogo from '../assets/logos/NIKE.webp';
import TCLogo from '../assets/logos/T&C.webp';
import ADIDASLogo from '../assets/logos/ADIDAS.webp';

// Featured brands list with WebP logos
export const featuredBrands = [
  { logo: ZaraLogo, name: "ZARA" },
  { logo: HMLogo, name: "H&M" },
  { logo: UniqloLogo, name: "UNIQLO" },
  { logo: HugoBossLogo, name: "HUGO BOSS" },
  { logo: LevisLogo, name: "LEVI'S" },
  { logo: CosLogo, name: "COS" },
  { logo: MassimoDuttiLogo, name: "MASSIMO DUTTI" },
  { logo: ValentinoLogo, name: "VALENTINO" },
  { logo: CartersLogo, name: "CARTER'S" },
  { logo: NextLogo, name: "NEXT" },
  { logo: GapLogo, name: "GAP" },
  { logo: SpeedoLogo, name: "SPEEDO" },
  { logo: MarksSpencerLogo, name: "MARKS & SPENCER" },
  { logo: MothercareLogo, name: "MOTHERCARE" },
  { logo: PrimarkLogo, name: "PRIMARK" },
  { logo: HanesLogo, name: "HANES" },
  { logo: NorthFaceLogo, name: "THE NORTH FACE" },
  { logo: MangoLogo, name: "MANGO" },
  { logo: OldNavyLogo, name: "OLD NAVY" },
  { logo: RolexLogo, name: "ROLEX" },
  { logo: PUMALogo, name: "PUMA" },
  { logo: NIKELogo, name: "NIKE" },
  { logo: TCLogo, name: "Tiffany & Co." },
  { logo: ADIDASLogo, name: "ADIDAS" },
];

const FeaturedBrands = () => {
  return (
    <section className="py-16 bg-luxury-beige/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-luxury-black/60 uppercase tracking-[0.2em] mb-4">
            Featured Brands
          </h2>
          <p className="text-2xl font-light text-luxury-black">
            Curated partnerships with luxury leaders
          </p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
          {featuredBrands.map((brand, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="w-20 h-20 mx-auto bg-luxury-white rounded-2xl border border-luxury-beige-dark flex items-center justify-center mb-3 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <p className="text-sm font-medium text-luxury-black/70 group-hover:text-luxury-gold transition-colors duration-300">
                {brand.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBrands;
