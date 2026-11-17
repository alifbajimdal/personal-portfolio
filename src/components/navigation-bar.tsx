"use client";

import { HomeIcon } from "lucide-react";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { navItems } from "@/lib/navigation-data";

const NavigationBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const HERO_EXIT_RATIO = 0.88;

  useEffect(() => {
    const hero = document.getElementById("hero");

    let threshold = window.innerHeight * HERO_EXIT_RATIO;
    let frame = 0;

    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY >= threshold)
    }

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update)
    }

    const measure = () => {
      if (!hero) {
        threshold = window.innerHeight * HERO_EXIT_RATIO;
      } else {
        const rect = hero.getBoundingClientRect();
        threshold = rect.top + window.scrollY + rect.height * HERO_EXIT_RATIO;
      }
      update()
    }

    measure();

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure);

    if (frame) window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.url.replace("#", "")))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      })
    },
    {
      root: null,
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    })
    
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect();
  }, [])

  return (
    <div className={cn("flex justify-center inset-x-0 z-50",
      isScrolled ? "fixed top-4" : "absolute bottom-12"
    )}>
      <Card className="flex-row items-center justify-center gap-6 w-fit px-6 py-3 shadow-lg dark:shadow-secondary dark:shadow-lg/25">
        <Link href="#hero">
          <HomeIcon />
        </Link>

        <Separator orientation="vertical" />

        <div className="flex gap-6 items-center">
          {navItems.map((item) => {
            const targetId = item.url.replace("#", "");
            const isActive = activeSection === targetId;

            return (
            <Link 
              key={item.label} 
              href={item.url}
              onClick={(e) => {
                e.preventDefault();

                const target = document.getElementById(targetId);

                if (!target) return;

                history.pushState(null, "", item.url);

                target.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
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
          )})}
        </div>
      </Card>
    </div>
  );
};

export default NavigationBar;
