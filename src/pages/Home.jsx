import React from "react";
import Video from "../components/home/Video";
import HomeTopText from "../components/home/HomeTopText";
import HomeMiddleText from "../components/home/HomeMiddleText";
import HomeBottomText from "../components/home/HomeBottomText";

const Home = () => {
  return (
    <div className="text-white">
      <div className="h-screen w-screen fixed">
        <Video />
      </div>
      <div className="h-screen w-screen relative overflow-hidden pb-3 flex flex-col justify-between">
        <HomeTopText />
        <HomeMiddleText />
        <HomeBottomText />
      </div>
    </div>
  );
};

export default Home;
