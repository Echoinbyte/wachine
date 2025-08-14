"use client";

import Link from "next/link";
import { TbDiscount } from "react-icons/tb";
import { ScrollParallax } from "react-just-parallax";
import { useRef } from "react";
import Image from "next/image";
import JoinSiegeButton from "@/components/landing/JoinSiegeButton";
import { BackgroundCircles, Gradient } from "@/design/Hero";
import { GiClothes } from "react-icons/gi";
import { GiLaptop } from "react-icons/gi";
import { GiSkills } from "react-icons/gi";
import { FaUserFriends } from "react-icons/fa";
import WarNotification from "@/components/landing/WarNotification";

const siegeIcons = [GiClothes, GiLaptop, GiSkills, FaUserFriends];
const WachineHero = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);
  return (
    <>
      <section
        id="home"
        className={`flex lg:flex-row flex-col mt-8 sm:mt-0 sm:py-16 py-6`}
      >
        <div
          className={`flex-1 flex justify-center items-start flex-col xl:px-0 sm:px-16 px-6`}
          ref={parallaxRef}
        >
          <div className="flex flex-row items-center py-[3px] px-2 sm:py-[6px] sm:px-4 bg-gradient-to-r from-[#60d3ea] via-blue-200 to-blue-400 rounded-[10px] mb-2">
            <TbDiscount className="w-8 h-8" />
            <p
              className={`font-poppins font-normal text-[14px] sm:text-[18px] leading-[30.8px] ml-2`}
            >
              <span className="text-black dark:text-white">
                <span className="text-slate-700 dark:text-slate-300">
                  {" "}
                  War stories
                </span>{" "}
                & peaceful lessons
              </span>
            </p>
          </div>

          <div className="flex flex-row justify-between items-center w-full">
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Learn{" "}
              <span className="bg-gradient-to-r from-[#60d3ea] via-blue-400 to-blue-600 bg-clip-text text-transparent">
                From Wars
              </span>
            </h1>
            <div className="sm:flex hidden md:mr-4 mr-0">
              <Link href={"https://hackclub.slack.com/archives/C08SKC6P85V"}>
                <JoinSiegeButton />
              </Link>
            </div>
          </div>
          <p
            className={`font-normal text-slate-700 dark:text-slate-300  text-[18px] leading-[30.8px] max-w-[470px] mt-5`}
          >
            Explore war history, understand conflict, and discover peace, all in
            one place. Wachine makes learning from the past meaningful and
            impactful. War is bad, but Siege war builds futures.
          </p>
        </div>

        <div
          className={`flex-1 flex justify-center items-center md:my-0 my-10 relative`}
        >
          <Image
            priority
            src="/hero.svg"
            alt="Hero image"
            width={512}
            height={1024}
            placeholder="blur"
            blurDataURL={"/hero.svg"}
            className="w-[100%] h-[100%] relative z-[5]"
          />
        </div>

        <div className={`sm:hidden flex justify-center items-center`}>
          <Link href={"https://hackclub.slack.com/archives/C08SKC6P85V"}>
            <JoinSiegeButton />
          </Link>
        </div>
        <BackgroundCircles parallaxRef={parallaxRef} />
      </section>

      <div className="relative max-w-[23rem] mt-24 md:mt-0 mx-auto md:max-w-5xl xl:mb-24">
        <div className="relative z-1 p-0.5 rounded-2xl bg-gradient-to-r from-[#60d3ea] via-blue-200 to-blue-400">
          <div className="relative rounded-[1rem]">
            <div className="h-[1.4rem] rounded-t-[0.9rem]" />

            <div className="aspect-[33/40] rounded-b-[0.9rem] overflow-hidden md:aspect-[688/490] lg:aspect-[1024/490]">
              <Image
                priority
                src={"/showcase.svg"}
                className="w-full"
                width={1024}
                height={490}
                alt="AI Image"
                placeholder="blur"
                blurDataURL={"/showcase.svg"}
              />

              <ScrollParallax isAbsolutelyPositioned>
                <ul className="hidden absolute -left-[5.5rem] bottom-[7.5rem] px-1 py-1 backdrop-blur border rounded-2xl xl:flex">
                  {siegeIcons.map((SiegeIcon, index) => (
                    <li className="p-5" key={index}>
                      <SiegeIcon className={"w-6 h-6"} />
                    </li>
                  ))}
                </ul>
              </ScrollParallax>

              <ScrollParallax isAbsolutelyPositioned>
                <WarNotification
                  className="hidden absolute -right-[5.5rem] bottom-[11rem] w-[18rem] xl:flex"
                  title="Beta war started!"
                />
              </ScrollParallax>
            </div>
          </div>

          <Gradient />
        </div>
      </div>
    </>
  );
};

export default WachineHero;
