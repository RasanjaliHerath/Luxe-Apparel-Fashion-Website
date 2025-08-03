import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from './components/ScrollToTop.jsx';
import SocialIconsBar from "./components/SocialIconsBar.jsx";
import Advertisebar from "./components/Advertisebar.jsx";
import Header from "./components/Header.jsx";
import HomePage from "./Home/Home.jsx";
import Clothing from "./pages/Clothing.jsx";
import Footwear from "./pages/FootwearPage.jsx"; 
import AccessoriesPage from "./pages/AccessoriesPage.jsx";
import ExploreCollection from "./pages/ExploreCollection.jsx";
import ContactFormAndMap from "./components/Contact/ContactFormAndMap.jsx";

//import KidsClothing from "./pages/KidsClothing.jsx";
//import WomenClothing from "./pages/WomenClothing.jsx";
//import MenClothing from "./pages/MenClothing.jsx";
import About from "./pages/About.jsx"; // Ensure this path is correct


import Contact from "./pages/contactpage.jsx"; // Ensure this path is correct
import Footer from "./components/Footer.jsx";
import TestimonialSection from "./components/TestimonialSection.jsx"; // Ensure this path is correct





export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Advertisebar />
      { <Header /> }
      <Routes>
        {<Route path="/" element={<HomePage />} />}
        <Route path="/clothing" element={<Clothing />} /> 
        <Route path="/about" element={<About />} />
        <Route path="/testimonial" element={<TestimonialSection />} />
        <Route path="/contact" element={<Contact />} /> 
         <Route path="/footwear" element={<Footwear />} />
           <Route path="/accessories" element={<AccessoriesPage />} />
            <Route path="/exploreCollection" element={<ExploreCollection />} />

            <Route path="/contactFormAndMap" element={<ContactFormAndMap />} />
        {/* <Route path="/kids-clothing" element={<KidsClothing />} /> */}
        {/* <Route path="/women-clothing" element={<WomenClothing />} />
           <Route path="/men-clothing" element={<MenClothing />} /> */}
        {/* <Route path="/termspolicy" element={<TermsPolicy />} /> 
        {/* <Route path="/all-iso" element={<AllISO />} />  
       
      
       
        <Route path="/iso17025Main" element={<ISO17025Main />} />
        <Route path="/iso18404Main" element={<ISO18404Main />} />
        <Route path="/iso19011Main" element={<ISO19011Main />} />
        <Route path="/iso22000Main" element={<ISO22000Main />} />
        <Route path="/fssc22000Main" element={<FSSC22000Main />} />
        <Route path="/iso22301Main" element={<ISO22301Main />} />
        <Route path="/iso22716Main" element={<ISO22716Main />} />
        <Route path="/iso27001Main" element={<ISO27001Main />} />
        <Route path="/iso37001Main" element={<ISO37001Main />} />
        <Route path="/iso45001Main" element={<ISO45001Main />} />
        <Route path="/ceMain" element={<CEMain />} />
        <Route path="/hacpMain" element={<HACPMain />} />
        <Route path="/gmpMain" element={<GMPMain />} /> */}

        
        {/* <Route path="/additional-services" element={<AdditionalManagementServices />} />
        <Route path="/administration" element={<Administration />} />
        <Route path="/hr" element={<HR />} />
        <Route path="/mrm" element={<MRM />} />
        <Route path="/inventory" element={<IMS />} /> */}
      

      
      


      </Routes>

      <SocialIconsBar
  phoneNumber="1234567890"
  fbUrl="https://facebook.com/yourpage"
  instaUrl="https://instagram.com/yourprofile"
  pinterestUrl="https://pinterest.com/yourprofile"
/>

    { <Footer /> }
    </BrowserRouter>
  );
}
