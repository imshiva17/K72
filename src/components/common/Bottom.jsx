import React from "react";

const Bottom = () => {
  return (
    <div className="bg-black h-[35vw] text-white px-2 py-4">
      <div className="flex justify-between items-start  ">
        <div className="flex justify-between items-start gap-6 text-6xl ">
          <h1 className="text-center font-[font2] hover:border-[#d3fd50] hover:text-[#d3fd50] text-white border-white px-8 pt-2 leading-14  border-2 rounded-full">
            FB
          </h1>
          <h1 className="text-center font-[font2] hover:border-[#d3fd50] hover:text-[#d3fd50] text-white border-white px-8 pt-2 leading-14  border-2 rounded-full">
            IG
          </h1>
          <h1 className="text-center font-[font2] hover:border-[#d3fd50] hover:text-[#d3fd50] text-white border-white px-8 pt-2 leading-14  border-2 rounded-full">
            IN
          </h1>
          <h1 className="text-center font-[font2] hover:border-[#d3fd50] hover:text-[#d3fd50] text-white border-white px-8 pt-2 leading-14  border-2 rounded-full">
            BE
          </h1>
        </div>
        <div className="text-center font-[font2] hover:border-[#d3fd50] hover:text-[#d3fd50] text-6xl text-white border-white px-6 pt-2 leading-16  border-2 rounded-full">
          <h1>CONTACT</h1>
        </div>
      </div>
      <div className="flex justify-between items-center mt-[49vh]">
        <div className="flex gap-3">
          <RiGlobalLine
            className="text-4xl text-white -mt-2"
            strokeWidth={0.1}
          />
          <div className="flex text-xl font-[font2]">
            <h3 className="uppercase ">bhopal_</h3>
            <Clock />
          </div>
        </div>
        <div className="flex uppercase gap-14 font-[font2] text-sm">
          <h4 className="hover:border-[#d3fd50] hover:text-[#d3fd50]">
            privacy policy
          </h4>
          <h4 className="hover:border-[#d3fd50] hover:text-[#d3fd50]">
            privacy notice
          </h4>
          <h4 className="hover:border-[#d3fd50] hover:text-[#d3fd50]">
            ethics report
          </h4>
          <h4 className="hover:border-[#d3fd50] hover:text-[#d3fd50]">
            consent choices
          </h4>
        </div>
        <div className="font-[font2] uppercase text-xl hover:border-[#d3fd50] hover:text-[#d3fd50]">
          <h4>back to top</h4>
        </div>
      </div>
    </div>
  );
};

export default Bottom;
