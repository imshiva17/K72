import React from "react";
import ProjectCard from "../components/projects/ProjectCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
// import BottomProject from "../components/projects/BottomProject";

const Projects = () => {
  const projects = [
    {
      image1: "/photos/img1.jpg",
      image2: "/photos/img2.png",
    },
    {
      image1: "/photos/img3.jpg",
      image2: "/photos/img4.jpg",
    },
    {
      image1: "/photos/img5.jpg",
      image2: "/photos/img6.jpg",
    },
    {
      image1: "/photos/img7.jpg",
      image2: "/photos/img8.jpg",
    },
    {
      image1: "/photos/img9.jpg",
      image2: "/photos/img10.jpg",
    },
    {
      image1: "/photos/img11.jpg",
      image2: "/photos/img12.jpg",
    },
    {
      image1: "/photos/img13.jpg",
      image2: "/photos/img14.jpg",
    },
    {
      image1: "/photos/img15.jpg",
      image2: "/photos/img16.jpg",
    },
    {
      image1: "/photos/img17.jpg",
      image2: "/photos/img18.avif",
    },
  ];

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.utils.toArray(".card").forEach((card) => {
      gsap.from(card, {
        height: "100px",
        stagger: {
          amount: 0.4,
        },
        scrollTrigger: {
          trigger: ".box",
          start: "top 100%",
          end: "top -150%",
          scrub: true,
          // markers: true,
        },
      });
    });
  });

  return (
    <div>
      <div className=" pt-[45vh]">
        <h2 className="font-[font2] text-[12vw] uppercase ">Projects</h2>
      </div>

      <div className="box -mt-16 px-3">
        {projects.map(function (e, i) {
          return (
            <div key={i} className="card w-full h-150 mb-3 flex gap-3">
              <ProjectCard image1={e.image1} image2={e.image2} />
            </div>
          );
        })}
      </div>

      {/* <BottomProject/> */}
    </div>
  );
};

export default Projects;
