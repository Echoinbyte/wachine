import Image from "next/image";
import Link from "next/link";

interface WarStory {
  id: number;
  title: string;
  description: string;
  iconUrl: string;
  backgroundUrl: string;
  link: string;
}

const warFeatures: WarStory[] = [
  {
    id: 1,
    title: "World War I Analysis",
    description:
      "Explore the devastating impact of the Great War. See why peace matters.",
    iconUrl: "/war.svg",
    backgroundUrl: "/features-border/border.svg",
    link: "https://en.wikipedia.org/wiki/World_War_I",
  },
  {
    id: 2,
    title: "World War II Chronicles",
    description: "Learn from history's deadliest conflict. Never again.",
    iconUrl: "/war.svg",
    backgroundUrl: "/features-border/border.svg",
    link: "https://en.wikipedia.org/wiki/World_War_II",
  },
  {
    id: 3,
    title: "Siege War Program",
    description:
      "Join the good war - code, build, ship. Win laptops, not lives.",
    iconUrl: "/siege.svg",
    backgroundUrl: "/features-border/border.svg",
    link: "https://hackclub.slack.com/archives/C08SKC6P85V",
  },
];

const WarStories = () => {
  return (
    <div className={"py-10 lg:py-16 xl:py-20"}>
      <div className="relative z-[2] flex flex-col justify-center items-center">
        <h2 className="text-4xl leading-[2.5rem] md:leading-[2.5rem] lg:text-5xl lg:leading-[3.5rem] xl:text-6xl xl:leading-tight text-center">
          War Stories with Wachine
        </h2>

        <div className="grid flex-wrap gap-10 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 mb-10 mt-10">
          {warFeatures?.map((warStory: WarStory) => {
            return (
              <div
                className="block relative bg-no-repeat bg-[length:100%_100%] sm:max-w-[24rem] md:max-w-[20rem]"
                style={{
                  backgroundImage: `url(${warStory.backgroundUrl})`,
                }}
                key={warStory.id}
              >
                <div className="relative z-[2] flex flex-col min-h-[22rem] p-[2.4rem]">
                  <h5 className="text-2xl leading-normal mb-5 text-black">
                    {warStory.title}
                  </h5>
                  <p className="font-light text-[0.875rem] leading-6 md:text-base mb-6 text-gray-900">
                    {warStory.description}
                  </p>
                  <div className="flex items-center mt-auto">
                    <Image
                      priority
                      src={warStory.iconUrl || "/placeholder.svg"}
                      width={48}
                      height={48}
                      alt={warStory.title || "War Story Icon"}
                      placeholder="blur"
                      blurDataURL={warStory.iconUrl || "/placeholder.svg"}
                    />
                    <Link
                      href={warStory.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto font-code text-xs font-bold uppercase tracking-wider text-blue-400 hover:text-blue-500 cursor-pointer transition-colors bg-white p-2 rounded-sm pointer-events-auto"
                    >
                      Choose Peace
                    </Link>
                  </div>
                </div>

                <div className="absolute top-0 left-1/4 w-full aspect-square bg-radial-gradient from-[#28206C] to-[#28206C]/0 to-70% pointer-events-none" />

                <svg className="block" width={0} height={0}>
                  <clipPath id="benefits" clipPathUnits="objectBoundingBox">
                    <path d="M0.079,0 h0.756 a0.079,0.083,0,0,1,0.058,0.026 l0.086,0.096 A0.079,0.083,0,0,1,1,0.179 V0.917 c0,0.046,-0.035,0.083,-0.079,0.083 H0.079 c-0.044,0,-0.079,-0.037,-0.079,-0.083 V0.083 C0,0.037,0.035,0,0.079,0" />
                  </clipPath>
                </svg>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WarStories;
