import React from "react";
import { Link } from "react-router-dom";
import { RiGlobalLine } from "react-icons/ri";
import Clock from "../common/Clock";

const HomeBottomText = () => {
  return (
    <div className="flex justify-start items-center">
      <div className="flex justify-center items-center gap-3 mt-[10vw] ml-2">
        <RiGlobalLine className="text-4xl text-white -mt-2"  strokeWidth={0.1} />
        <div className="flex text-xl font-[font2]">
          <h3 className="uppercase ">bhopal_</h3>
          <Clock/>
        </div>
      </div>
      <div className="font-[font2] flex items-center justify-center gap-6 ml-12 mt-20">
        <Link
          to="/projects"
          className="text-[6vw] leading-[4.5vw] border-[3px] border-white rounded-full px-7 pt-6 uppercase hover:border-[#d3fd50] hover:text-[#d3fd50]"
        >
          Projects
        </Link>
        <Link
          to="/agency"
          className="text-[6vw] leading-[4.5vw] border-[3px] border-white rounded-full px-7 pt-6 uppercase hover:border-[#d3fd50] hover:text-[#d3fd50]"
        >
          Agency
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
