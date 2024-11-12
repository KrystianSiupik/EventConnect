import React from "react";

import CardInfo from "./CardInfo";
import textContents from "../utilities/textContents";
import { imagesImports } from "../utilities/imagesImports";
const InfoSection = () => {
  return (
    <div className="flex flex-col gap-[12rem]" id="info">
      <div className="flex justify-between items-center">
        <CardInfo
          heading={textContents.sections[0].title}
          Customstyle={{ width: "50%" }}
          isRed={true}
        >
          {textContents.sections[0].text}
        </CardInfo>
        <div className=" flex justify-center w-[50%] items-center">
          <img src={imagesImports.Calendar} alt="Calendar" />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className=" flex justify-center w-[50%] items-center">
          <img src={imagesImports.Notification} alt="Notification" />
        </div>
        <CardInfo
          heading={textContents.sections[1].title}
          Customstyle={{ width: "50%" }}
          isRed={false}
        >
          {textContents.sections[1].text}
        </CardInfo>
      </div>

      <div className="flex justify-between items-center">
        <CardInfo
          heading={textContents.sections[2].title}
          Customstyle={{ width: "50%" }}
          isRed={false}
        >
          {textContents.sections[2].text}
        </CardInfo>
        <div className=" flex justify-center w-[50%] items-center">
          <img src={imagesImports.Active} alt="Active" />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className=" flex justify-center w-[50%] items-center">
          <img src={imagesImports.Map} alt="Map" />
        </div>
        <CardInfo
          heading={textContents.sections[3].title}
          Customstyle={{ width: "50%" }}
          isRed={true}
        >
          {textContents.sections[3].text}
        </CardInfo>
      </div>
    </div>
  );
};

export default InfoSection;
