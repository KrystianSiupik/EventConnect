import React from "react";
import CardInfo from "./CardInfo";

const Footer = () => {
  const headingStyle = { fontSize: "1.5rem", cursor: "pointer" };
  const paragraphStyle = { fontSize: "1rem" };

  return (
    <div className=" w-full flex justify-center items-center">
      <div className="pl-[25%] flex flex-col  justify-center">
        <div className="flex flex-row">
          <CardInfo
            heading={"About us"}
            headingStyle={headingStyle}
            paragraphStyle={paragraphStyle}
          >
            Learn more about our mission to connect people through events and
            activities
          </CardInfo>
          <CardInfo
            heading={"Policy"}
            headingStyle={headingStyle}
            paragraphStyle={paragraphStyle}
          >
            Read how we protect your data and ensure your privacy.
          </CardInfo>

          <CardInfo
            heading={"Follow"}
            headingStyle={headingStyle}
            paragraphStyle={paragraphStyle}
          >
            Stay connected: Facebook | Twitter | Instagram
          </CardInfo>
        </div>
        <div className="flex flex-row">
          <CardInfo
            heading={"Contact"}
            headingStyle={headingStyle}
            paragraphStyle={paragraphStyle}
          >
            Have questions or feedback? Reach out to us at email@example.com or
            call us at +123 456 789.
          </CardInfo>
          <CardInfo
            heading={"Terms of Service"}
            headingStyle={headingStyle}
            paragraphStyle={paragraphStyle}
          >
            Understand the rules and guidelines for using our platform.
          </CardInfo>

          <CardInfo
            heading={"Terms of Service"}
            headingStyle={headingStyle}
            paragraphStyle={paragraphStyle}
          >
            Understand the rules and guidelines for using our platform.
          </CardInfo>
        </div>
      </div>
    </div>
  );
};

export default Footer;
