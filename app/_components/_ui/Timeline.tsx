"use client";

import { ExperienceItem } from "@/app/_data/data";
import gsap from "gsap";
import { DrawSVGPlugin, MotionPathPlugin, ScrollTrigger } from "gsap/all";
import { useLayoutEffect, useRef, useState } from "react";
import { OutsideLinksButton } from "./OutsideLinksButton";

interface TimelineProps {
  expData: ExperienceItem[];
}

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, DrawSVGPlugin);

const Timeline = ({ expData }: TimelineProps) => {
  const mainSvgRef = useRef<SVGSVGElement>(null);
  const theLineRef = useRef<SVGPathElement>(null);
  const followingCircleRef = useRef<SVGCircleElement>(null);

  const secondCircleRef = useRef<SVGCircleElement>(null);
  const thirdCircleRef = useRef<SVGCircleElement>(null);
  const fourthCircleRef = useRef<SVGCircleElement>(null);
  const fifthCircleRef = useRef<SVGCircleElement>(null);
  const sixthCircleRef = useRef<SVGCircleElement>(null);
  const seventhCircleRef = useRef<SVGCircleElement>(null);
  const eightCircleRef = useRef<SVGCircleElement>(null);

  const secondTextRef = useRef<SVGTextElement>(null);
  const thirdTextRef = useRef<SVGTextElement>(null);
  const fourthTextRef = useRef<SVGTextElement>(null);
  const fifthTextRef = useRef<SVGTextElement>(null);
  const sixthTextRef = useRef<SVGTextElement>(null);
  const seventhTextRef = useRef<SVGTextElement>(null);
  const eightTextRef = useRef<SVGTextElement>(null);

  const secondDivRef = useRef<HTMLDivElement>(null);
  const thirdDivRef = useRef<HTMLDivElement>(null);
  const fourthDivRef = useRef<HTMLDivElement>(null);
  const fifthDivRef = useRef<HTMLDivElement>(null);
  const sixthDivRef = useRef<HTMLDivElement>(null);
  const seventhDivRef = useRef<HTMLDivElement>(null);
  const eightDivRef = useRef<HTMLDivElement>(null);

  const [positions, setPositions] = useState<{ top: number; left: number }[]>(
    []
  );
  const [svgHeight, setSvgHeight] = useState<number>(0);
  const [scaleFactor, setScaleFactor] = useState<number>(1);

  // Detect mobile screen
  useLayoutEffect(() => {
    const handleResize = () => {
      setScaleFactor(window.innerWidth < 768 ? 2 : 1);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Corrected getPosition (do NOT multiply by scaleFactor)
  const getPosition = (circle: SVGCircleElement | null) => {
    if (!circle || !mainSvgRef.current) return { top: 0, left: 0 };
    const svgRect = mainSvgRef.current.getBoundingClientRect();
    const circleRect = circle.getBoundingClientRect();
    return {
      top: circleRect.top - svgRect.top + circleRect.height / 2,
      left: circleRect.left - svgRect.left + circleRect.width / 2,
    };
  };

  // Calculate positions
  useLayoutEffect(() => {
    if (!mainSvgRef.current) return;

    const svgRect = mainSvgRef.current.getBoundingClientRect();
    setSvgHeight(svgRect.height);

    const pos1 = getPosition(secondCircleRef.current);
    const pos2 = getPosition(thirdCircleRef.current);
    const pos3 = getPosition(fourthCircleRef.current);
    const pos4 = getPosition(fifthCircleRef.current);
    const pos5 = getPosition(sixthCircleRef.current);
    const pos6 = getPosition(seventhCircleRef.current);
    const pos7 = getPosition(eightCircleRef.current);

    setPositions([pos1, pos2, pos3, pos4, pos5, pos6, pos7]);
  }, [scaleFactor]);

  const scaledY = (y: number) => y * scaleFactor;

  // GSAP Animations (unchanged)
  useLayoutEffect(() => {
    if (
      !mainSvgRef.current ||
      !theLineRef.current ||
      !followingCircleRef.current ||
      positions.length === 0
    )
      return;

    const divTargets = [
      secondDivRef.current,
      thirdDivRef.current,
      fourthDivRef.current,
      fifthDivRef.current,
      sixthDivRef.current,
      seventhDivRef.current,
      eightDivRef.current,
    ].filter(Boolean);

    const circleTargets = [
      secondCircleRef.current,
      thirdCircleRef.current,
      fourthCircleRef.current,
      fifthCircleRef.current,
      sixthCircleRef.current,
      seventhCircleRef.current,
      eightCircleRef.current,
    ].filter(Boolean);

    const textTargets = [
      secondTextRef.current,
      thirdTextRef.current,
      fourthTextRef.current,
      fifthTextRef.current,
      sixthTextRef.current,
      seventhTextRef.current,
      eightTextRef.current,
    ].filter(Boolean);

    gsap.set([...divTargets, ...circleTargets, ...textTargets], {
      autoAlpha: 0,
      scale: 0.8,
    });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: mainSvgRef.current,
        scrub: true,
        start: "top center",
        end: "bottom bottom",
      },
    });

    const pulsestl = gsap.timeline({
      defaults: { scale: 2, transformOrigin: "center" },
    });

    const animateGroups = [
      [secondCircleRef.current, secondTextRef.current, secondDivRef.current],
      [thirdCircleRef.current, thirdTextRef.current, thirdDivRef.current],
      [fourthCircleRef.current, fourthTextRef.current, fourthDivRef.current],
      [fifthCircleRef.current, fifthTextRef.current, fifthDivRef.current],
      [sixthCircleRef.current, sixthTextRef.current, sixthDivRef.current],
      [seventhCircleRef.current, seventhTextRef.current, seventhDivRef.current],
      [eightCircleRef.current, eightTextRef.current, eightDivRef.current],
    ];

    const times = [0.94, 1.44, 1.99, 2.67, 3.37, 4.14, 4.84];
    animateGroups.forEach((group, i) =>
      pulsestl.fromTo(group, {}, { scale: 1, autoAlpha: 1 }, times[i])
    );

    tl.to(followingCircleRef.current, { autoAlpha: 1, duration: 0.05 })
      .fromTo(
        theLineRef.current,
        { drawSVG: "100% 100%" },
        { drawSVG: "0% 100%", duration: 6 },
        0
      )
      .fromTo(
        followingCircleRef.current,
        {
          motionPath: {
            path: theLineRef.current,
            align: theLineRef.current,
            alignOrigin: [0.5, 0.5],
            start: 1,
            end: 1,
          },
        },
        {
          motionPath: {
            path: theLineRef.current,
            align: theLineRef.current,
            alignOrigin: [0.5, 0.5],
            start: 1,
            end: 0,
          },
          duration: 6,
        },
        0
      )
      .add(pulsestl, 0);

    return () => {
      tl.kill();
      pulsestl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [positions]);

  return (
    <div className="flex flex-row h-fit w-full relative overflow-hidden">
      <div className="w-[55%] md:w-[60%] h-fit flex-shrink-0 overflow-hidden">
        <svg
          ref={mainSvgRef}
          xmlns="http://www.w3.org/2000/svg"
          viewBox={`0 -50 500 ${1500 * scaleFactor}`}
          className="w-full h-auto overflow-hidden relative bg-black"
        >
          {/* Motion Path */}
          <path
            ref={theLineRef}
            className="theLine"
            d={`
              M -5,${scaledY(1420)}
              Q 450 ${scaledY(1170)} 300 ${scaledY(950)}
              T 130 ${scaledY(650)}
              Q 100 ${scaledY(550)} 250 ${scaledY(300)}
              T 0 0
            `}
            fill="none"
            stroke="#b3b29f"
            strokeWidth="12px"
          />

          {/* Circles */}
          <circle
            ref={followingCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball ball01 opacity-0"
            r="20"
            cx="50"
            cy={scaledY(10)}
          />
          <circle
            ref={secondCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball02"
            r="20"
            cx="261"
            cy={scaledY(98)}
          />
          <circle
            ref={thirdCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball03"
            r="20"
            cx="285"
            cy={scaledY(228)}
          />
          <circle
            ref={fourthCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball04"
            r="20"
            cx="195"
            cy={scaledY(398)}
          />
          <circle
            ref={fifthCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball05"
            r="20"
            cx="135"
            cy={scaledY(568)}
          />
          <circle
            ref={sixthCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball06"
            r="20"
            cx="179"
            cy={scaledY(758)}
          />
          <circle
            ref={seventhCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball07"
            r="20"
            cx="339"
            cy={scaledY(1058)}
          />
          <circle
            ref={eightCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball08"
            r="20"
            cx="195"
            cy={scaledY(1298)}
          />

          {/* Times */}
          {[
            secondTextRef,
            thirdTextRef,
            fourthTextRef,
            fifthTextRef,
            sixthTextRef,
            seventhTextRef,
            eightTextRef,
          ].map((ref, i) => (
            <text
              key={i}
              ref={ref}
              x={
                i === 0
                  ? 130
                  : i === 1
                  ? 81
                  : i === 2
                  ? 41
                  : i === 3
                  ? 16
                  : i === 4
                  ? 41
                  : i === 5
                  ? 55
                  : 55
              }
              y={scaledY([108, 235, 405, 575, 765, 1065, 1305][i])}
              className="body-text opacity-0"
              style={{ fill: "#ebebe8" }}
            >
              {expData[i].time}
            </text>
          ))}
        </svg>

        {/* Divs — same as your original code */}
        {positions[0] && (
          <div
            ref={secondDivRef}
            className="absolute body-text-3 text-center w-[55%] md:w-[50%]"
            style={{
              top: positions[0].top,
              left: positions[0].left,
              transform: `translate(10%, -${
                (positions[0].top / svgHeight) * 100 + 40
              }%)`,
            }}
          >
            <p>{expData[0].description}</p>
          </div>
        )}
        {positions[1] && (
          <div
            ref={thirdDivRef}
            className="absolute body-text-3 text-center w-[60%] md:w-[50%]"
            style={{
              top: positions[1].top,
              left: positions[1].left,
              transform: `translate(10%, -${
                (positions[1].top / svgHeight) * 100 + 30
              }%)`,
            }}
          >
            <p>{expData[1].description}</p>
          </div>
        )}
        {positions[2] && (
          <div
            ref={fourthDivRef}
            className="absolute body-text-3 text-center w-[60%] md:w-[50%]"
            style={{
              top: positions[2].top,
              left: positions[2].left,
              transform: `translate(10%, -${
                (positions[2].top / svgHeight) * 100 + 30
              }%)`,
            }}
          >
            <p>{expData[2].description}</p>
          </div>
        )}
        {positions[3] && (
          <div
            ref={fifthDivRef}
            className="absolute body-text-3 text-center w-[60%] md:w-[50%]"
            style={{
              top: positions[3].top,
              left: positions[3].left,
              transform: `translate(10%, -${
                (positions[3].top / svgHeight) * 100 + 10
              }%)`,
            }}
          >
            <p>{expData[3].description}</p>
          </div>
        )}
        {positions[4] && (
          <div
            ref={sixthDivRef}
            className="absolute body-text-3 text-center w-[60%] md:w-[50%]"
            style={{
              top: positions[4].top,
              left: positions[4].left,
              transform: `translate(20%, -${
                (positions[4].top / svgHeight) * 100
              }%)`,
            }}
          >
            <h1 className="body-text-header font-semibold">
              {expData[4].title}
            </h1>
            <p>{expData[4].description}</p>
          </div>
        )}
        {positions[5] && (
          <div
            ref={seventhDivRef}
            className="absolute body-text-3 text-center w-[55%] md:w-[50%]"
            style={{
              top: positions[5].top,
              left: positions[5].left,
              transform: `translate(10%, -${
                (positions[5].top / svgHeight) * 100 - 25
              }%)`,
            }}
          >
            <div className="flex flex-col gap-y-1 md:gap-y-6 text-start">
              <h1 className="body-text-header font-semibold">
                {expData[5].title}
              </h1>
              <p>{expData[5].description[0]}</p>
              <div className="flex flex-col gap-y-1 md:gap-y-4">
                <p className="text-stone-400">{expData[5].description[1]} :</p>
                <p>● {expData[5].description[2]}</p>
                <p>● {expData[5].description[3]}</p>
                <p>● {expData[5].description[4]}</p>
                <p>● {expData[5].description[5]}</p>
                {expData[5]?.outerLinks?.[0] && (
                  <OutsideLinksButton
                    href={expData[5].outerLinks[0]}
                    className="w-fit body-text-3 m-responsive-tb-small"
                    projectCard={true}
                  >
                    {expData[5].description[6]}
                  </OutsideLinksButton>
                )}
              </div>
            </div>
          </div>
        )}
        {positions[6] && (
          <div
            ref={eightDivRef}
            className="absolute body-text-3 text-center w-[60%] md:w-[50%]"
            style={{
              top: positions[6].top,
              left: positions[6].left,
              transform: `translate(20%, -${
                (positions[6].top / svgHeight) * 100 - 45
              }%)`,
            }}
          >
            <p>{expData[6].description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Timeline;
