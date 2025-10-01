"use client";

import Link from "next/link";
import { Navlinks, Socials } from "../../_data/data";
import { useRef, useState } from "react";
import { OutsideLinksButton } from "./OutsideLinksButton";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface NavProps {
  navlinks: Navlinks;
  socials: Socials[];
}

export default function Navbar({ navlinks, socials }: NavProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const navRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLLIElement[]>([]);
  const contactRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);
  const burgerTl = useRef<gsap.core.Timeline>(null);

  const toggleMenu = () => {
    if (isOpen) {
      tl.current?.reverse();
      burgerTl.current?.reverse();
    } else {
      tl.current?.play();
      burgerTl.current?.play();
    }
    setIsOpen(!isOpen);
  };

  useGSAP(() => {
    gsap.set(navRef.current, {
      borderTopLeftRadius: "100%",
      borderBottomLeftRadius: "100%",
      xPercent: 100,
      autoAlpha: 0,
    });
    gsap.set(linksRef.current, { xPercent: 20, autoAlpha: 0 });
    gsap.set(contactRef.current, { xPercent: 20, autoAlpha: 0 });

    tl.current = gsap
      .timeline({ paused: true })
      .to(navRef.current, {
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        autoAlpha: 1,
        xPercent: 0,
        duration: 1,
        ease: "power3.out",
      })
      .to(
        linksRef.current,
        {
          autoAlpha: 1,
          xPercent: 0,
          stagger: 0.2,
          duration: 0.5,
          ease: "power2.out",
        },
        "<"
      )
      .to(
        contactRef.current,
        {
          autoAlpha: 1,
          xPercent: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: "power2.out",
        },
        "<+1"
      );

    burgerTl.current = gsap
      .timeline({ paused: true })
      .to(topRef.current, {
        rotate: 45,
        y: 6,
        duration: 0.7,
        ease: "power2.inOut",
      })
      .to(
        bottomRef.current,
        {
          rotate: -45,
          y: -6,
          duration: 0.7,
          ease: "power2.inOut",
        },
        "<"
      );
  }, []);

  return (
    <>
      {/* --------------------------------------------- */}
      {/* Navbar Start */}
      <nav
        ref={navRef}
        className="opacity-0 fixed bg-black/60 backdrop-blur-2xl z-40 flex flex-col justify-between w-full h-full px-10 py-16 md:py-28 gap-y-8 sm:w-1/2 sm:left-1/2 2xl:w-1/3 2xl:left-2/3  select-none"
      >
        {/* ----------------------------------------------- */}
        {/* Navlinks */}
        <ul className="flex flex-col gap-1 uppercase navlinks text-accent-500 ">
          {navlinks.map((id, idx) => (
            <li
              key={idx}
              ref={(el) => {
                if (el) linksRef.current[idx] = el;
              }}
            >
              <Link
                className="hover:text-accent-300 cursor-pointer duration-500 transition-all"
                href={`#${id}`}
              >
                {id}
              </Link>
            </li>
          ))}
        </ul>

        {/* ----------------------------------------------- */}
        {/* Links to Socials and CV */}

        <div
          ref={contactRef}
          className="flex flex-col flex-wrap justify-between gap-8 md:flex-row pr-8"
        >
          <div className="font-bold text-text-secondary">
            <p className="subheading tracking-tight text-accent-500/50">
              E-mail
            </p>
            <p className="body-text lowercase text-pretty">
              fahimorko4122@gmail.com
            </p>
            <div className="flex flex-col flex-wrap w-fit">
              <OutsideLinksButton href={"mailto:fahimorko4122@gmail.com"}>
                Get in Touch
              </OutsideLinksButton>
              <OutsideLinksButton
                href={"fahim-orko-full-stack-developer.pdf"}
                download={true}
              >
                Downlaod CV
              </OutsideLinksButton>
            </div>
          </div>

          <div className="font-bold text-text-secondary">
            <p className="subheading tracking-tight text-accent-500/50 pb-1">
              Socials
            </p>
            <div className="flex flex-col flex-wrap">
              {socials.map((social, idx) => (
                <OutsideLinksButton key={idx} href={social.href}>
                  {` ${social.name} `}
                </OutsideLinksButton>
              ))}
            </div>
          </div>
        </div>

        {/* ----------------------------------------------- */}
        {/* Burger Icon*/}

        {/* ----------------------------------------------- */}
      </nav>

      {/* Navbar End */}

      {/* --------------------------------------------- */}
      {/* Animated Hamburger menu Start */}
      <div
        // style={{ backgroundImage: "var(--gradient-accent-1)" }}
        className="fixed z-40 flex flex-col items-center justify-center gap-2 transition-all duration-300 rounded-full cursor-pointer w-10 h-12 md:w-14 md:h-16 top-8 right-6 md:top-10 md:right-10 select-none bg-black/60 border-2 md:border-4 border-accent-500/90"
        onClick={toggleMenu}
      >
        <span
          ref={topRef}
          className="block w-6 md:w-8 h-0.5 md:h-1 bg-accent-500/90 rounded-full"
        />
        <span
          ref={bottomRef}
          className="block w-6 md:w-8 h-0.5 md:h-1 bg-accent-500/90 rounded-full"
        />
      </div>

      {/* Animated Hamburger menu End */}
      {/* --------------------------------------------- */}
    </>
  );
}
