import { useState, useRef } from "react";
import { gsap } from "gsap";
import { imagesImports } from "../../utilities/imagesImports";
import { useNavigate } from "react-router-dom";

const LeftMenu = ({ menuItems }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const sidebarRef = useRef(null);
  const arrowRef = useRef(null);

  // Use useNavigate hook for programmatic navigation
  const navigate = useNavigate();

  const toggleSidebar = () => {
    const tl = gsap.timeline({ defaults: { duration: 0.5 } });

    if (isCollapsed) {
      // Otwórz pasek boczny
      tl.to(sidebarRef.current, { width: "15%" }).to(
        arrowRef.current,
        { rotate: "0deg" },
        "<"
      );
    } else {
      // Zwiń pasek boczny
      tl.to(sidebarRef.current, { width: "3%" }).to(
        arrowRef.current,
        { rotate: "180deg" },
        "<"
      );
    }

    setIsCollapsed(!isCollapsed);
  };

  const navigateToHistory = () => {
    navigate("/history"); // Use navigate to go to the history page
  };

  const navigateToAccount = () => {
    navigate("/Account"); // Use navigate to go to the history page
  };

  const handleMouseEnter = (e) => {
    const target = e.currentTarget;
    gsap.to(target, {
      backgroundColor: "#d3d3d3", // Szary kolor na hover
      duration: 0.3,
    });
  };

  const handleMouseLeave = (e) => {
    const target = e.currentTarget;
    gsap.to(target, {
      backgroundColor: "#ffffff", // Powrót do białego
      duration: 0.3,
    });
  };

  const handleClick = (e) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement("div");
    ripple.style.position = "absolute";
    ripple.style.borderRadius = "50%";
    ripple.style.background = "#a9a9a9";
    ripple.style.width = "0px";
    ripple.style.height = "0px";
    ripple.style.pointerEvents = "none";
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    target.appendChild(ripple);

    gsap.to(ripple, {
      width: Math.max(rect.width, rect.height) * 2,
      height: Math.max(rect.width, rect.height) * 2,
      opacity: 0,
      duration: 0.6,
      onComplete: () => {
        ripple.remove();
      },
    });
  };

  return (
    <div
      ref={sidebarRef}
      className="relative left-0 top-0 w-[15%] h-[calc(100vh-6rem)] bg-white"
    >
      <div className="flex flex-col items-center h-full overflow-hidden">
        {menuItems.map((items, index) => (
          <div
            key={index}
            className={`w-full h-[4rem] px-2 flex items-center justify-left gap-4 text-black border-b-2 border-[#9b9b9b] font-thin cursor-pointer relative overflow-hidden`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={(e) => {
              handleClick(e);
              if (items.name === "History") {
                navigateToHistory(); // Navigate to the history page
              } else if (items.name === "Account") {
                navigateToAccount();
              }
            }}
          >
            <img
              src={items.img}
              className="w-[2rem] h-[2rem] object-contain"
              alt={items.name}
            />
            {!isCollapsed && <div>{items.name}</div>}
          </div>
        ))}
      </div>
      <div
        className="absolute right-0 top-[25%] translate-x-[50%] translate-y-[25%] w-[3rem] h-[3rem] rounded-full bg-white flex items-center justify-center cursor-pointer"
        onClick={toggleSidebar}
      >
        <img
          ref={arrowRef}
          src={imagesImports.ArrowBlackRight}
          alt="Arrow Toggle"
          className="w-[1.5rem] h-[1.5rem] object-contain border-[#3b3b3b] border-2 rounded-full"
        />
      </div>
    </div>
  );
};

export default LeftMenu;
