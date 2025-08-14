"use client";

import Link from "next/link";
import Image from "next/image";
import { IoNavigate } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import MobileNav from "./MobileNavbar";

const WachineNavbar = () => {
  return (
    <>
      <div className={"sticky z-[1502] top-0 inset-x-0 h-14 navbar"}>
        <header className="relative">
          <div className="border-b border-white/20 dark:border-white/10">
            <div className="flex h-14 items-center">
              <MobileNav />

              <div className="ml-4 flex lg:ml-0">
                <Link href={"/"}>
                  <Image
                    priority
                    alt="Logo Logo"
                    src={"../../logo.svg"}
                    width={48}
                    height={48}
                    className="h-12 w-12"
                    placeholder="blur"
                    blurDataURL="/logo.svg"
                  />
                </Link>
              </div>

              <div className="ml-auto flex items-center gap-6">
                <div className="w-full flex-1 md:w-auto md:flex-none">
                  <Link
                    href={"https://hackclub.slack.com/archives/C08SKC6P85V"}
                    className="inline-flex items-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input hover:bg-accent hover:text-accent-foreground px-4 py-2 relative h-8 w-full justify-start rounded-[0.5rem] bg-muted/50 text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64 cursor-pointer"
                  >
                    <span className="hidden lg:inline-flex items-center gap-2">
                      <IoNavigate />
                      Join Siege
                    </span>
                    <span className="inline-flex lg:hidden">
                      <FaSearch />
                    </span>
                    <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.3rem] hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                      <span className="text-xs">Ctrl</span>K
                    </kbd>
                  </Link>
                </div>
                <div className="flex flex-row items-center justify-center gap-2 lg:gap-6">
                  <span
                    className={"flex lg:flex h-6 w-px bg-muted"}
                    aria-hidden="true"
                  />
                  <div className="flex flex-1 lg:items-center lg:justify-end lg:space-x-6">
                    <Link
                      href={"https://hackclub.slack.com/archives/C09A8DBGNCV"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({
                          variant: "ghost",
                        }),
                        "hidden lg:inline-flex"
                      )}
                    >
                      Join #siege-announcements &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      </div>
    </>
  );
};

export default WachineNavbar;
