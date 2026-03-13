import React from "react";
import Video from "./Video";

const HomeTopText = () => {
  return (
    <div className="font-[font1] text-center">
      <div className="text-[9.5vw] uppercase leading-[9.5vw] flex justify-center items-center">
        The spark for
      </div>
      <div className="text-[9.5vw] uppercase leading-[9vw] flex justify-center items-center">
        all
        <div className="h-[7vw] -mt-6 w-[16vw] rounded-full overflow-hidden">
          <Video />
        </div>
        things
      </div>
      <div className="text-[9.5vw] uppercase leading-[9vw] flex justify-center items-center">creative</div>
    </div>
  );
};

export default HomeTopText;