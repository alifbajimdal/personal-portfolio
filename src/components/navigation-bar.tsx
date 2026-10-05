"use client";

import { HomeIcon } from "lucide-react";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "cn";

const navItems = [
  {
    label: "About",
    url: "/",
  },
  {
    label: "Experience",
    url: "/",
  },
  {
    label: "Projects",
    url: "/",
  },
  {
    label: "Contact",
    url: "/",
  },
];

const NavigationBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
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

  return (
    <div className={cn("flex justify-center inset-x-0 z-50",
      isScrolled ? "fixed top-4" : "absolute bottom-12"
    )}>
      <Card className="flex-row items-center justify-center gap-6 w-fit px-6 py-3">
        <HomeIcon />
        <Separator orientation="vertical" />
        <div className="flex gap-6">
          {navItems.map((item) => (
            <Link key={item.label} href={item.url}>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default NavigationBar;
