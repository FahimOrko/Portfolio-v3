"use client";

import { ExperienceItem } from "@/app/_data/data";
import { useGSAP } from "@gsap/react";
import {
  DrawSVGPlugin,
  GSDevTools,
  MotionPathPlugin,
  ScrollTrigger,
} from "gsap/all";
import gsap from "gsap";
import { useLayoutEffect, useRef, useState } from "react";

interface TimelineProps {
  expData: ExperienceItem[];
}

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, DrawSVGPlugin, GSDevTools);

const Timeline = ({ expData }: TimelineProps) => {
  const mainSvgRef = useRef<SVGSVGElement>(null);
  const theLineRef = useRef<SVGPathElement>(null);
  const [positions, setPositions] = useState<{ top: number; left: number }[]>(
    []
  );
  const [svgHeight, setSvgHeight] = useState<number>(0);

  // ---- all cirle refs
  const followingCircleRef = useRef<SVGCircleElement>(null);
  const secondCircleRef = useRef<SVGCircleElement>(null);
  const thirdCircleRef = useRef<SVGCircleElement>(null);
  const fourthCircleRef = useRef<SVGCircleElement>(null);
  const fifthCircleRef = useRef<SVGCircleElement>(null);
  const sixthCircleRef = useRef<SVGCircleElement>(null);
  const seventhCircleRef = useRef<SVGCircleElement>(null);
  const eightCircleRef = useRef<SVGCircleElement>(null);

  // ---- all text ref
  const secondTextRef = useRef<SVGTextElement>(null);
  const thirdTextRef = useRef<SVGTextElement>(null);
  const fourthTextRef = useRef<SVGTextElement>(null);
  const fifthTextRef = useRef<SVGTextElement>(null);
  const sixthTextRef = useRef<SVGTextElement>(null);
  const seventhTextRef = useRef<SVGTextElement>(null);
  const eightTextRef = useRef<SVGTextElement>(null);

  // ---- all div ref
  const secondDivRef = useRef<HTMLDivElement>(null);
  const thirdDivRef = useRef<HTMLDivElement>(null);
  const fourthDivRef = useRef<HTMLDivElement>(null);
  const fifthDivRef = useRef<HTMLDivElement>(null);
  const sixthDivRef = useRef<HTMLDivElement>(null);
  const seventhDivRef = useRef<HTMLDivElement>(null);
  const eightDivRef = useRef<HTMLDivElement>(null);

  const getPosition = (circle: SVGCircleElement | null) => {
    if (!circle || !mainSvgRef.current) return { top: 0, left: 0 };

    const svgRect = mainSvgRef.current.getBoundingClientRect();
    const circleRect = circle.getBoundingClientRect();

    return {
      top: circleRect.top - svgRect.top + circleRect.height / 2,
      left: circleRect.left - svgRect.left + circleRect.width / 2,
    };
  };

  // useGSAP(() => {
  //   if (
  //     !mainSvgRef.current ||
  //     !theLineRef.current ||
  //     !followingCircleRef.current
  //   )
  //     return;

  //   if (
  //     !secondDivRef.current ||
  //     !thirdDivRef.current ||
  //     !fourthDivRef.current ||
  //     !fifthDivRef.current ||
  //     !sixthDivRef.current ||
  //     !seventhDivRef.current ||
  //     !eightDivRef.current
  //   ) {
  //     const divTargets = [
  //       secondDivRef.current,
  //       thirdDivRef.current,
  //       fourthDivRef.current,
  //       fifthDivRef.current,
  //       sixthDivRef.current,
  //       seventhDivRef.current,
  //       eightDivRef.current,
  //     ].filter(Boolean);

  //     gsap.set(divTargets, { autoAlpha: 0, scale: 0.8 });
  //   }

  //   const tl = gsap.timeline({
  //     defaults: {
  //       ease: "none",
  //     },
  //     scrollTrigger: {
  //       trigger: mainSvgRef.current,
  //       scrub: true,
  //       start: "top center",
  //       end: "bottom center",
  //     },
  //   });

  //   const pulsestl = gsap.timeline({
  //     defaults: {
  //       scale: 2,
  //       transformOrigin: "center",
  //     },
  //   });

  //   // animating all circle, text and side divs values opaciaty to 1 and scaling up a bit
  //   pulsestl
  //     .fromTo(
  //       [secondCircleRef.current, secondTextRef.current, secondDivRef.current],
  //       {},
  //       { scale: 1, autoAlpha: 1 },
  //       0.94
  //     )
  //     .fromTo(
  //       [thirdCircleRef.current, thirdTextRef.current, thirdDivRef.current],
  //       {},
  //       { scale: 1, autoAlpha: 1 },
  //       1.44
  //     )
  //     .fromTo(
  //       [fourthCircleRef.current, fourthTextRef.current, fourthDivRef.current],
  //       {},
  //       { scale: 1, autoAlpha: 1 },
  //       1.99
  //     )
  //     .fromTo(
  //       [fifthCircleRef.current, fifthTextRef.current, fifthDivRef.current],
  //       {},
  //       { scale: 1, autoAlpha: 1 },
  //       2.67
  //     )
  //     .fromTo(
  //       [sixthCircleRef.current, sixthTextRef.current, sixthDivRef.current],
  //       {},
  //       { scale: 1, autoAlpha: 1 },
  //       3.37
  //     )
  //     .fromTo(
  //       [
  //         seventhCircleRef.current,
  //         seventhTextRef.current,
  //         seventhDivRef.current,
  //       ],
  //       {},
  //       { scale: 1, autoAlpha: 1 },
  //       4.14
  //     )
  //     .fromTo(
  //       [eightCircleRef.current, eightTextRef.current, eightDivRef.current],
  //       {},
  //       { scale: 1, autoAlpha: 1 },
  //       4.84
  //     );

  //   tl.to(followingCircleRef.current, { autoAlpha: 1, duration: 0.05 })
  //     .fromTo(
  //       theLineRef.current,
  //       { drawSVG: "100% 100%" },
  //       { drawSVG: "0% 100%", duration: 6 },
  //       0
  //     )
  //     .fromTo(
  //       followingCircleRef.current,
  //       {
  //         motionPath: {
  //           path: theLineRef.current,
  //           align: theLineRef.current,
  //           alignOrigin: [0.5, 0.5],
  //           start: 1, // Start at the END of the path
  //           end: 1, // same value so it starts from that point
  //         },
  //       },
  //       {
  //         motionPath: {
  //           path: theLineRef.current,
  //           align: theLineRef.current,
  //           alignOrigin: [0.5, 0.5],
  //           start: 1, // from the end
  //           end: 0, // to the beginning (top)
  //         },
  //         duration: 6,
  //       },
  //       0
  //     )
  //     .add(pulsestl, 0);

  //   // GSDevTools.create({ animation: tl });
  // }, []);

  useLayoutEffect(() => {
    if (!mainSvgRef.current) return;

    const svgRect = mainSvgRef.current.getBoundingClientRect();
    const svgHeight = svgRect.height;
    setSvgHeight(svgHeight);

    const pos1 = getPosition(secondCircleRef.current);
    const pos2 = getPosition(thirdCircleRef.current);
    const pos3 = getPosition(fourthCircleRef.current);
    const pos4 = getPosition(fifthCircleRef.current);
    const pos5 = getPosition(sixthCircleRef.current);
    const pos6 = getPosition(seventhCircleRef.current);
    const pos7 = getPosition(eightCircleRef.current);

    setPositions([pos1, pos2, pos3, pos4, pos5, pos6, pos7]);
  }, []);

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
        end: "bottom center",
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

    animateGroups.forEach((group, i) => {
      pulsestl.fromTo(group, {}, { scale: 1, autoAlpha: 1 }, times[i]);
    });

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
  }, [positions]);

  return (
    <div className="flex flex-row h-fit w-full relative overflow-hidden">
      <div className="w-[55%] md:w-[60%] h-fit flex-shrink-0 overflow-hidden">
        <svg
          id="svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -50 500 1500"
          className="w-full h-auto overflow-opacity-0 relative bg-black"
          ref={mainSvgRef}
        >
          <path className="line01 line" d="M 10 100 600 100"></path>
          <path className="line02 line" d="M 10 250 600 250"></path>
          <path className="line03 line" d="M 10 400 600 400"></path>
          <path className="line04 line" d="M 10 600 600 600"></path>
          <path className="line05 line" d="M 10 800 600 800"></path>
          <path className="line06 line" d="M 10 1000 600 1000"></path>
          <path className="line07 line" d="M 10 1200 600 1200"></path>

          <text
            ref={secondTextRef}
            className="body-text opacity-0 text01"
            style={{ fill: "#ebebe8" }}
            x="130"
            y="108"
          >
            {expData[0].time}
          </text>
          <text
            ref={thirdTextRef}
            className="body-text opacity-0 text02"
            style={{ fill: "#ebebe8" }}
            x="81"
            y="255"
          >
            {expData[1].time}
          </text>
          <text
            ref={fourthTextRef}
            className="body-text opacity-0 text03"
            style={{ fill: "#ebebe8" }}
            x="41"
            y="405"
          >
            {expData[2].time}
          </text>
          <text
            ref={fifthTextRef}
            className="body-text opacity-0 text04"
            style={{ fill: "#ebebe8" }}
            x="5"
            y="605"
          >
            {expData[3].time}
          </text>
          <text
            ref={sixthTextRef}
            className="body-text opacity-0 text05"
            style={{ fill: "#ebebe8" }}
            x="41"
            y="805"
          >
            {expData[4].time}
          </text>
          <text
            ref={seventhTextRef}
            className="body-text opacity-0 text05"
            style={{ fill: "#ebebe8" }}
            x="40"
            y="1005"
          >
            {expData[5].time}
          </text>
          <text
            ref={eightTextRef}
            className="body-text opacity-0 text05"
            style={{ fill: "#ebebe8" }}
            x="125"
            y="1205"
          >
            {expData[6].time}
          </text>

          <path
            ref={theLineRef}
            className="theLine"
            d="
        M -5,1420
        Q 450 1170 300 950
        T 130 650
        Q 100 550 250 300
        T 0 0
        "
            fill="none"
            stroke="#b3b29f"
            strokeWidth="12px"
          />

          {/* intial circle */}
          <circle
            ref={followingCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball ball01 opacity-0"
            r="20"
            cx="50"
            cy="10"
          ></circle>

          {/* All the other cricles that pop up  */}
          <circle
            ref={secondCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball02"
            r="20"
            cx="261"
            cy="98"
          ></circle>
          <circle
            ref={thirdCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball03"
            r="20"
            cx="275"
            cy="248"
          ></circle>
          <circle
            ref={fourthCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball04"
            r="20"
            cx="195"
            cy="398"
          ></circle>
          <circle
            ref={fifthCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball05"
            r="20"
            cx="125"
            cy="598"
          ></circle>
          <circle
            ref={sixthCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball06"
            r="20"
            cx="201"
            cy="798"
          ></circle>
          <circle
            ref={seventhCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball07"
            r="20"
            cx="323"
            cy="998"
          ></circle>
          <circle
            ref={eightCircleRef}
            style={{ fill: "#ebebe8" }}
            className="ball opacity-0 ball08"
            r="20"
            cx="281"
            cy="1198"
          ></circle>
        </svg>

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
            className="absolute  body-text-3 text-center w-[60%] md:w-[50%]"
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
            className="absolute  body-text-3 text-center w-[60%] md:w-[50%]"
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
            className="absolute  body-text-3 text-center w-[60%] md:w-[50%]"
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
              transform: `translate(10%, -${
                (positions[4].top / svgHeight) * 100 - 5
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
            className="absolute  body-text-3 text-center w-[55%] md:w-[50%]"
            style={{
              top: positions[5].top,
              left: positions[5].left,
              transform: `translate(10%, -${
                (positions[5].top / svgHeight) * 100 - 15
              }%)`,
            }}
          >
            <div className="flex flex-col gap-y-1 md:gap-y-6">
              <h1 className="body-text-header font-semibold">
                {expData[5].title}
              </h1>
              <p>{expData[5].description}</p>
            </div>
          </div>
        )}

        {positions[6] && (
          <div
            ref={eightDivRef}
            className="absolute  body-text-3 text-center w-[60%] md:w-[50%]"
            style={{
              top: positions[6].top,
              left: positions[6].left,
              transform: `translate(10%, -${
                (positions[6].top / svgHeight) * 100 - 30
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
