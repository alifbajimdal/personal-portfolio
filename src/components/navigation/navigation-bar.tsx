"use client";

import { HomeIcon } from "lucide-react";
import { Card } from "../ui/card";
import { Separator } from "../ui/separator";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { navItems } from "@/lib/navigation-data";
import { scrollEffect, scrollToSection, sectionEffect } from "./utils";

const NavigationBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    scrollEffect(setIsScrolled)
  }, [])

  useEffect(() => {
    sectionEffect(setActiveSection)
  }, [])

  return (
    <div className={cn("flex justify-center inset-x-0 z-50",
      isScrolled ? "fixed top-4" : "absolute bottom-12"
    )}>
      <Card className="hidden sm:flex flex-row items-center justify-center gap-6 w-fit px-6 py-3 shadow-lg dark:shadow-secondary dark:shadow-lg/25">
        <Link href="#hero">
          <HomeIcon size={20}/>
        </Link>

        <Separator orientation="vertical" />

        <div className="flex gap-6 items-center">
          {navItems.slice(1).map((item) => {
            const targetId = item.url.replace("#", "");
            const isActive = activeSection === targetId;

            return (
              <Link 
                key={item.label} 
                href={item.url}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.url)
                }}
                className={cn(
                  'transition-colors duration-300',
                  isActive
                    ? 'font-semibold text-secondary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <span>
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </Card>
    </div>
  );
};

export default NavigationBar;
