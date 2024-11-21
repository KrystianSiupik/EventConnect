import React from "react";
import CardInfo from "./CardInfo";
import textContents from "../utilities/textContents";

const InstructionSection = () => {
  return (
    <div className="flex flex-col gap-[12rem]">
      <div className="flex justify-between items-center">
        <CardInfo
          heading={textContents.instruction[0].title}
          Customstyle={{ width: "50%" }}
          headingStyle={{ fontSize: "3rem" }}
          paragraphStyle={{ fontSize: "1.5rem", color: "#D9D9D9" }}
        >
          {textContents.instruction[0].text}
        </CardInfo>
      </div>
      <div className="flex  flex-row-reverse justify-between items-center">
        <CardInfo
          heading={textContents.instruction[1].title}
          Customstyle={{ width: "50%" }}
          headingStyle={{ fontSize: "3rem" }}
          paragraphStyle={{ fontSize: "1.5rem", color: "#D9D9D9" }}
        >
          {textContents.instruction[1].text}
        </CardInfo>
      </div>

      <div className="flex  justify-between items-center">
        <CardInfo
          heading={textContents.instruction[2].title}
          Customstyle={{ width: "50%" }}
          headingStyle={{ fontSize: "3rem" }}
          paragraphStyle={{ fontSize: "1.5rem", color: "#D9D9D9" }}
        >
          {textContents.instruction[2].text}
        </CardInfo>
      </div>

      <div className="flex  flex-row-reverse justify-between items-center">
        <CardInfo
          heading={textContents.instruction[3].title}
          Customstyle={{ width: "50%" }}
          headingStyle={{ fontSize: "3rem" }}
          paragraphStyle={{ fontSize: "1.5rem", color: "#D9D9D9" }}
        >
          {textContents.instruction[3].text}
        </CardInfo>
      </div>
    </div>
  );
};

export default InstructionSection;
