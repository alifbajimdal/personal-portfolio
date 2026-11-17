import Link from "next/link";
import NavigationBar from "../navigation-bar";
import { Button } from "../ui/button";
import Highlight from "../highlight-text";
import { FileTextIcon } from "lucide-react";
import { SocmedItems } from "@/lib/text-content";
import { DarkModeButton } from "../dark-mode-button";

export default function HeroSection() { 
  return (
    <section id="hero" className="relative h-dvh px-12 py-24 overflow-hidden flex justify-center">
      <div className="space-y-12 relative w-full max-w-6xl right-0 h-full flex flex-col justify-between">
        <div className="flex gap-12 items-center justify-between">
          <div className="flex gap-6 items-center">
            {SocmedItems.map((item, index) => (
              <Link key={index} href={item.url}>
                <span
                  className="block size-6 transition-colors bg-foreground hover:bg-secondary"
                  style={{
                    maskImage: `url(${item.icons.src})`,
                    maskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    maskSize: 'contain',
                  }}
                />
              </Link>
            ))}
          </div>
          <DarkModeButton/>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-heading-1">
              <Highlight>Farras</Highlight> Alif Daffa&apos;
            </h1>
            <h3 className="text-heading-3">Front-End Web <Highlight>Developer</Highlight></h3>
          </div>

          <p className="max-w-xl">
            I build responsive, user-friendly web interfaces with a focus on clean code, thoughtful design, and seamless user experiences.
          </p>

          <a 
            target="_blank"
            rel="noopener noreferrer"
            href="/documents/CV_Frontend-Developer_Farras-Alif-Daffa.pdf"
          >
            <Button 
              variant={'outline'}
              className='text-secondary px-6 py-4 hover:bg-secondary dark:hover:bg-secondary/90'
              >
              <FileTextIcon/> View My CV
            </Button>
          </a>
        </div>

        <div />
      </div>
      <NavigationBar />
    </section>
  );
}
