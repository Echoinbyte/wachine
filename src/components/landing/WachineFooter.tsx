"use client";

import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

const WachineFooter = () => {
  return (
    <footer className="flex-grow-0">
      <Separator className="w-full "></Separator>
      <div className="">
        <div className="pb-2 pt-4">
          <div className="flex justify-center">
            <Image
              priority
              alt="Wachine Logo"
              src={"/logo.svg"}
              width={144}
              height={144}
              className="h-36 w-36"
              placeholder="blur"
              blurDataURL="/logo.svg"
            />
          </div>
        </div>
      </div>
      <div className="py-10 md:flex md:items-center md:justify-between">
        <div className="text-center md:text-left">
          <p className="text-sm text-slate-800">
            &copy; {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>

        <div className="mt-4 flex items-center justify-center md:mt-0">
          <div className="flex space-x-8">
            <Link
              href="https://en.wikipedia.org/wiki/World_War_I"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-800 hover:text-slate-900"
            >
              WWI History
            </Link>
            <Link
              href="https://en.wikipedia.org/wiki/World_War_II"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-800 hover:text-slate-900"
            >
              WWII History
            </Link>
            <Link
              href="https://hackclub.slack.com/archives/C08SKC6P85V"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-800 hover:text-slate-900"
            >
              Join #Siege
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default WachineFooter;
