import Link from "next/link";
import NavigationBar from "../navigation/navigation-bar";
import { Button } from "../ui/button";
import Highlight from "../common/highlight-text";
import { FileTextIcon } from "lucide-react";
import { SocmedItems } from "@/lib/text-content";
import { DarkModeButton } from "../dark-mode-button";
import LocalClock from "./1_Hero/local-clock";
import { ThemeSwitcher } from "../theme-switcher";
import { NumericalSummary } from "./1_Hero/numerical-summary";
import { NavigationDrawer } from "../navigation/navigation-drawer";
import { ThemeFloatingButton } from "../theme-floating-button";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative h-dvh px-12 py-24 overflow-hidden flex justify-center"
    >
      <div className="space-y-12 relative w-full max-w-6xl right-0 h-full flex flex-col justify-between">
        <div className="flex gap-6 sm:gap-12 items-center justify-between">
          <div className="flex gap-4 sm:gap-6 items-center">
            {SocmedItems.map((item, index) => (
              <Link 
                key={index} 
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span
                  className="block size-6 transition-colors bg-foreground hover:bg-primary"
                  style={{
                    maskImage: `url(${item.icons.src})`,
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                  }}
                />
              </Link>
            ))}
          </div>
          <div className="hidden sm:flex flex-col-reverse lg:flex-row gap-4 lg:gap-8 items-start sm:items-end lg:items-center">
            <LocalClock />
            <div className="flex gap-2 items-center">
              <DarkModeButton />
              <ThemeSwitcher />
            </div>
          </div>
          <NavigationDrawer/>
        </div>

        <div className="space-y-12 lg:space-y-6">
          <div className="flex flex-col lg:flex-row gap-8 justify-between">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-heading-1">
                  <Highlight>Farras</Highlight> Alif Daffa&apos;
                </h1>
                <h3 className="text-heading-3">
                  Front-End Web <Highlight>Developer</Highlight>
                </h3>
              </div>
              <p className="max-w-xl">
                I build responsive, user-friendly web interfaces with a focus on
                clean code, thoughtful design, and seamless user experiences.
              </p>
            </div>

            <NumericalSummary />
          </div>

          <a
            target="_blank"
            rel="noopener noreferrer"
            href="/documents/CV_Frontend-Developer_Farras-Alif-Daffa.pdf"
          >
            <Button
              variant={"outline"}
              className="px-8 py-5 dark:border-primary/50 hover:bg-primary dark:hover:bg-primary/90 hover:text-background"
            >
              <FileTextIcon /> View My CV
            </Button>
          </a>
        </div>

        <span />
      </div>
      <NavigationBar />
      <ThemeFloatingButton/>
    </section>
  );
}
