import { useEffect, useState } from "react";
import { BsChevronDoubleUp } from "react-icons/bs";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      {visible && (
        <BsChevronDoubleUp
          onClick={scrollToTop}
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            fontSize: "2rem",
            cursor: "pointer",
            color: "#f7bf09ff"
          }}
        />
      )}
    </div>
  );
};

export default BackToTop;
