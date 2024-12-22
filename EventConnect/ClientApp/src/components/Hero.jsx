import React, { useEffect, useState } from "react";
import { gsap } from "gsap";
import CustomButton from "./CustomButton";

const navigateToInfo = () => {
  window.location.href = "#info";
};

const Hero = () => {
  useEffect(() => {
    // Tworzymy timeline dla animacji
    const tl = gsap.timeline();

    tl.from(".hero-title", {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });

    tl.from(".hero-connect", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 1,
      ease: "power3.out",
    });

    tl.to(".hero-connect", {
      color: "red",
      duration: 0.5,
      ease: "power3.out",
    });

    // Animujemy pionową linię, przesuwając ją w poziomie
    tl.from(".vertical-line", {
      x: "-100%", // Zaczynamy od lewej strony
      duration: 1,
      ease: "power3.out",
    });

    tl.to(".vertical-line", {
      x: "100%", // Przesuwamy do końca słowa CONNECT
      duration: 1,
      ease: "power3.out",
    });

    tl.from(".hero-button", {
      y: 50,
      opacity: 0,
      delay: 1,
      duration: 1,
      ease: "power3.out",
    });
  }, []);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth); // Aktualizuj stan po każdej zmianie rozmiaru
    };

    window.addEventListener("resize", handleResize);

    // Usuń nasłuchiwanie po odmontowaniu komponentu
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);


  return (
    <div className=" flex flex-col justify-center items-center text-center h-[calc(100vh-12rem)] px-4 py-6">
      <div
        className=" sm:text-[2rem] md:text-[4rem] 2xl:text-[8rem]  text-white font-semibold leading-tight hero-title mb-[6rem]
      "
      >
        CREATE EVENTS
        <br />
        <span className="hero-connect ">
          <span className="vertical-line">|</span>CONNECT
        </span>{" "}
        WITH THE PEOPLE
      </div>

      {windowWidth > 768 && (
        <CustomButton
          outline={true}
          Customstyle={{ width: "140px", marginTop: "6rem" }}
          buttonAction={navigateToInfo}
          className="hero-button"
        >
          Get Started
        </CustomButton>
      )}
    </div>
  );
};

export default Hero;
