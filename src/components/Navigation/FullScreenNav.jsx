import React, { useContext, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { NavbarContext } from "../../context/NavContext";

const FullScreenNav = () => {
  const fullNavLinksRef = useRef(null);
  const fullScreenRef = useRef(null);
  const crossRef = useRef(null);

  const [navOpen, setNavOpen] = useContext(NavbarContext);

  function gsapAnimation() {
    const tl = gsap.timeline();
    tl.to(".fullScreenNav", {
      display: "block",
    });

    tl.to(".stairs", {
      delay: 0.2,
      height: "100%",
      stagger: {
        amount: -0.3,
      },
    });

    tl.to(".link", {
      opacity: 1,
      rotateX: 0,
      stagger: {
        amount: 0.3,
      },
    });

    tl.to(".navLink", {
      opacity: 1,
    });
  }

  function gsapAnimationReverse() {
    const tl = gsap.timeline();

    tl.to(".link", {
      opacity: 0,
      rotateX: 90,
      stagger: {
        amount: 0.1,
      },
    });

    tl.to(".stairs", {
      height: 0,
      stagger: {
        amount: 0.1,
      },
    });

    tl.to(".navLink", {
      opacity: 0,
    });

    tl.to(".fullScreenNav", {
      display: "none",
    });
  }

  useGSAP(
    function () {
      if (navOpen) {
        gsapAnimation();
      } else {
        gsapAnimationReverse();
      }
    },
    [navOpen]
  );

  return (
    <div
      ref={fullScreenRef}
      id="fullScreenNav"
      className="fullScreenNav hidden text-white h-screen w-full overflow-hidden absolute z-50"
    >
      <div className="h-screen w-full fixed">
        <div className="h-full w-full flex">
          <div className="stairs w-1/6 bg-black"></div>
          <div className="stairs w-1/6 bg-black"></div>
          <div className="stairs w-1/6 bg-black"></div>
          <div className="stairs w-1/6 bg-black"></div>
          <div className="stairs w-1/6 bg-black"></div>
          <div className="stairs w-1/6 bg-black"></div>
        </div>
      </div>
      <div ref={fullNavLinksRef} className="relative">
        <div className=" navLink flex w-full justify-between items-start p-3">
          <div className="">
            <div className="w-30">
              <svg
                className=" w-full"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 103 44"
              >
                <path
                  fill="white"
                  fillRule="evenodd"
                  d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
                ></path>
              </svg>
            </div>
          </div>
          <div
            ref={crossRef}
            onClick={() => {
              setNavOpen(false);
            }}
            onMouseEnter={() => {
              gsap.to(crossRef.current.children, {
                backgroundColor: "#d3fd50",
                duration: 0.1,
              });
            }}
            onMouseLeave={() => {
              gsap.to(crossRef.current.children, {
                backgroundColor: "white",
                duration: 0.1,
              });
            }}
            className="h-30 w-30 relative cursor-pointer flex items-center justify-center"
          >
            <div className="h-36 w-0.5 absolute rotate-45 bg-white"></div>
            <div className="h-36 w-0.5 absolute -rotate-45 bg-white"></div>
          </div>
        </div>
        <div className="py-15">
          <div className="link origin-top border-t relative cursor-pointer border-white">
            <h1 className="font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
              Projects
            </h1>
            <div className="moveLink absolute flex bg-[#d3fd50] text-black top-0">
              <div className=" moveX flex items-center gap-8">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  See Everything
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  See Everything
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center gap-8">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  See Everything
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  See Everything
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/caseStudies/iA_BRAND/Thumbnail.png?w=640&h=290&s=755b635c06d126151d64017fa1042a7c"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top border-t relative cursor-pointer border-white">
            <h1 className="font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
              Agency
            </h1>
            <div className="moveLink absolute flex bg-[#d3fd50] text-black top-0">
              <div className=" moveX flex items-center gap-8">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Know us
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Know us
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec"
                  alt=""
                />
              </div>
              <div className=" moveX flex items-center gap-8">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Know us
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Know us
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top border-t relative cursor-pointer border-white">
            <h1 className="font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
              Contacts
            </h1>
            <div className="moveLink absolute flex bg-[#d3fd50] text-black top-0">
              <div className=" moveX flex items-center gap-8">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Send us a fax
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&h=290&s=4f8134f04fe18db7382b99cec63c95f5"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Send us a fax
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/teamMembers/CAMILLE_640X290_2.jpg?w=640&h=290&s=245670e7fb5e1d229c25bfc5129b8577"
                  alt=""
                />
              </div>
              <div className=" moveX flex items-center gap-8">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Send us a fax
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b.png?w=640&h=290&s=4f8134f04fe18db7382b99cec63c95f5"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Send us a fax
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/teamMembers/CAMILLE_640X290_2.jpg?w=640&h=290&s=245670e7fb5e1d229c25bfc5129b8577"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top border-y  relative cursor-pointer border-white">
            <h1 className="font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
              Blog
            </h1>
            <div className="moveLink absolute flex bg-[#d3fd50] text-black top-0">
              <div className=" moveX flex items-center gap-8">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Read Articles
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Read Articles
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                  alt=""
                />
              </div>
              <div className=" moveX flex items-center gap-8">
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Read Articles
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] text-[8vw] text-center leading-[0.8] pt-7 uppercase ">
                  Read Articles
                </h2>
                <img
                  className="h-[5.5vw] w-65 mt-3 shrink-0 rounded-full object-cover"
                  src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenNav;
