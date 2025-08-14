import React from "react";
import WachineHero from "@/components/landing/WachineHero";
import WachineFooter from "@/components/landing/WachineFooter";
import WarStatistics from "@/components/landing/WarStatistics";
import WarStories from "@/components/landing/WarStories";

function WachineLandingPage() {
  return (
    <>
      <div className={` w-full`}>
        <div className={`w-full`}>
          <WachineHero></WachineHero>
        </div>
      </div>
      <div className={`sm:mx-16 mx-6 flex justify-center items-center`}>
        <div className="w-full">
          <WarStatistics></WarStatistics>
          <WarStories></WarStories>
        </div>
      </div>
      <WachineFooter></WachineFooter>
    </>
  );
}

export default WachineLandingPage;
