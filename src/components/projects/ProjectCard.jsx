import React from "react";

const ProjectCard = (props) => {
  return (
    <>
      <div className="w-1/2 h-full relative overflow-hidden rounded-none transition-all duration-500 hover:rounded-4xl group">
        <img
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 "
          src={props.image1}
          alt=""
        />
        <div className="opacity-0 transition-opacity duration-500 group-hover:opacity-100 absolute top-0 left-0 flex justify-center items-center h-full w-full bg-black/10 ">
          <h2 className="uppercase text-[3.5vw] text-center font-[font2] text-white border-white px-6 pt-4 leading-15  border-2 rounded-full ">
            view project
          </h2>
        </div>
      </div>
      <div className="w-1/2 h-full relative overflow-hidden rounded-none transition-all duration-500 hover:rounded-4xl group">
        <img
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 "
          src={props.image2}
          alt=""
        />
        <div className="opacity-0 transition-opacity duration-500 group-hover:opacity-100 absolute top-0 left-0 flex justify-center items-center h-full w-full bg-black/10 ">
          <h2 className="uppercase text-[3.5vw] text-center font-[font2] text-white border-white px-6 pt-4 leading-15  border-2 rounded-full ">
            view project
          </h2>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
