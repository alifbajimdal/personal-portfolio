import { navItems } from "@/lib/navigation-data";
import { DotIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DalangImage from "@public/assets/nombor_satu_england.jpg";
import { SectionWrapper } from "../section-wrapper";

export const AppFooter = () => {
  return (
    <footer className="px-6 py-2">
      <SectionWrapper
        sectionClassName="py-4!"
        divClassName="flex-row! justify-between"
      >
        <div className="flex-2">
          <div className="relative aspect-square w-full max-w-36 shrink-0 overflow-hidden">
            <Image
              src={DalangImage}
              alt="Dalang Placeholder"
              fill
              className="object-cover rounded-full"
            />
          </div>
        </div>
        <div className="flex flex-1 gap-8 justify-between flex-col md:flex-row">
          <ol className="space-y-2">
            {navItems.map((nav, index) => (
              <Link key={index} href={nav.url}>
                <li>{nav.label}</li>
              </Link>
            ))}
          </ol>
          <ol>
            <li>Dark Mode</li>
          </ol>
        </div>
      </SectionWrapper>

      <div className="space-y-2 text-small text-muted-foreground">
        <div className="w-full h-px bg-muted-foreground" />
        <div className="flex flex-col-reverse md:flex-row md:gap-4 justify-between items-center">
          <h6>@2026.All Rights Reserved</h6>
          <div className="flex gap-1 items-center">
            <h6>Built using React and NextJS</h6>
            <DotIcon />
            <a href="">See repository for this project</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
