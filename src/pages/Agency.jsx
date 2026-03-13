import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef } from 'react'

const Agency = () => {
    gsap.registerPlugin(ScrollTrigger)

  const imgDivRef = useRef(null);
  const imgRef = useRef(null);

  const imgArray = [
    "/photos/pic1.jpg",
    "/photos/pic2.jpg",
    "/photos/pic3.jpg",
    "/photos/pic4.jpg",
    "/photos/pic5.jpg",
    "/photos/pic6.jpg",
    "/photos/pic7.jpg",
    "/photos/pic8.jpg",
  ];

   useGSAP(function () {
      gsap.to(imgDivRef.current, {
        scrollTrigger: {
          trigger: imgDivRef.current,
          // markers: true,
          start: "top 31%",
          end: "top -70%",
          pin: true,
          pinSpacing: true,
          pinReparent: true,
          pinType: "transform",
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: function (elem) {
            let imgIndex;
            if (elem.progress < 1) {
              imgIndex = Math.floor(elem.progress * imgArray.length);
            } else {
              imgIndex = imgArray.length - 1;
            }
            if (imgRef.current) imgRef.current.src = imgArray[imgIndex];
          },
        },
      });
    });

  return (
    <div>
      <div className="section1 py-1">
        <div
          ref={imgDivRef}
          className="h-[19vw] w-[14.5vw] overflow-hidden rounded-2xl absolute top-64 left-[30vw]"
        >
          <img
            ref={imgRef}
            className="w-full h-full object-cover"
            src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7"
            alt=""
          />
        </div>
        <div className="relative font-[font2]">
          <div className="mt-[52vh] ">
            <h1 className="text-[20vw] text-center  uppercase leading-[18vw]">
              SEVEN7Y
              <br />
              TWO
            </h1>
          </div>
          <div className="ml-[42%]  mt-8">
            <p className="text-5xl">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;We’re
              inquisitive and <br />
              open-minded, and we make sure <br />
              creativity crowds out ego from <br />
              every corner. A brand is a living <br />
              thing, with values, a personality
              <br /> and a story. If we ignore that, we <br />
              can achieve short-term success,
              <br /> but not influence that goes the
              <br /> distance. We bring that perspective
              <br /> to every brand story we help tell.
            </p>
          </div>
        </div>
      </div>
      <div className="section2 h-screen"></div>
    </div>
  );
};

export default Agency;
