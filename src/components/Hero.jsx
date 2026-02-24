import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Hero.css";
gsap.registerPlugin(ScrollTrigger);
const Hero = () => {
  const sectionRef = useRef(null);
  const carRef = useRef(null);
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".hero-title span", {
        opacity: 0,
        y: 60,
        stagger: 0.05,
        duration: 1,
        ease: "power3.out",
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
        },
      });
      const carWidth = carRef.current.offsetWidth;
      const screenWidth = window.innerWidth;
      gsap.set(carRef.current, {
        x: -carWidth * 0.5,
      });
      ScrollTrigger.refresh();
      tl.to(carRef.current, {
        x: screenWidth - carWidth * 0.2,
        ease: "none",
      });
      ScrollTrigger.refresh();
      tl.to(
        ".text-mask",
        {
          width: 0,
          ease: "none",
        },
        0,
      );
      tl.to(
        ".metric-card",
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.25,
          ease: "power3.out",
          duration: 0.6,
        },
        0.41,
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={sectionRef} className="hero-wrapper">
      <div className="green-banner">
        <h1 className="hero-title">
          {"WELCOMEITZFIZZ".split("").map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
        </h1>

        <div className="text-mask"></div>
      </div>
      <div className="metrics-container">
        <div className="metric-card lime">
          <h2>58%</h2>
          <p>Increase in pick up point use</p>
        </div>
        <div className="metric-card sky">
          <h2>23%</h2>
          <p>Decreased in customer phone calls</p>
        </div>
      </div>
      <div className="car-track">
        <img
          ref={carRef}
          src="car2.webp"
          alt="Car"
          className="horizontal-car"
        />
      </div>
    </div>
  );
};

export default Hero;
