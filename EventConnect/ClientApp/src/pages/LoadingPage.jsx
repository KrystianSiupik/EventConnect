import React, { useEffect } from "react";
import { gsap } from "gsap";
import { imagesImports } from "../utilities/imagesImports";

const LoadingPage = () => {
  useEffect(() => {
    // Animacja obrotu 360 stopni w nieskończoność
    gsap.to(".loading-logo", {
      rotation: 360,
      repeat: -1, // powtarzanie w nieskończoność
      duration: 3, // czas trwania pełnego obrotu
      ease: "linear", // bez opóźnienia w ruchu
    });
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center bg-black">
      <img src={imagesImports.Logo} alt="Logo" className="loading-logo " />
      <div className="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] text-white flex justify-center items-center">
        <h1>Loading...</h1>
      </div>
    </div>
  );
};

export default LoadingPage;
