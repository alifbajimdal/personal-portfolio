import { navItems } from "@/lib/navigation-data";
import { DotIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DalangImage from "@public/assets/nombor_satu_england.jpg";
import { SectionWrapper } from "../section-wrapper";
import { SocmedItems } from "@/lib/text-content";

export const AppFooter = () => {
  return (
    <footer className="px-6 py-2">
      <SectionWrapper
        sectionClassName="py-4!"
        divClassName="flex-row! justify-between items-start"
      >
        <div className="flex flex-3 flex-col lg:flex-row gap-24 items-center">
          <div className="relative aspect-square w-full max-w-36 shrink-0 flex-none overflow-hidden">
            <Image
              src={DalangImage}
              alt="Dalang Placeholder"
              fill
              className="object-cover rounded-full"
            />
          </div>

          <ol className="space-y-4">
            {SocmedItems.map((item) => (
              <li key={item.tooltip}>
                <a href={item.url} className="flex gap-2">
                  <span>
                    <Image
                      src={item.icons}
                      alt={`socmed_${item.tooltip}`}
                      width={24}
                      height={24}
                    />
                  </span>
                  <p>
                    {item.account_id}
                  </p>
                </a>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-1 gap-8 justify-between flex-col lg:flex-row">
          <ol className="space-y-2">
            <h6 className="text-body-semibold text-secondary">
              Menu
            </h6>
            {navItems.map((nav, index) => (
              <li key={index}>
                <Link  href={nav.url}>
                  {nav.label}
                </Link>
              </li>
            ))}
          </ol>

          <ol className="space-y-2">
            <h6 className="text-body-semibold text-secondary">
              Features
            </h6>
            <li>Dark Mode</li>
            <li>Dark Mode</li>
            <li>Dark Mode</li>
          </ol>
        </div>
      </SectionWrapper>

      <div className="space-y-2 text-small text-muted-foreground">
        <div className="w-full h-px bg-muted-foreground" />
        <div className="flex flex-col-reverse lg:flex-row lg:gap-4 justify-between items-center">
          <h6>@2026.All Rights Reserved</h6>
          <div className="flex gap-1 items-center">
            <h6>Built using React and NextJS</h6>
            <DotIcon />
            <a href="">See this repository</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
