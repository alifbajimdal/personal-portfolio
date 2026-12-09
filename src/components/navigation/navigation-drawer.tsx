"use client";

import { MenuIcon } from "lucide-react";
import { Button } from "../ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";
import { navItems } from "@/lib/navigation-data";
import Link from "next/link";
import { cn } from "cn";
import { useEffect, useRef, useState } from "react";
import { Separator } from "../ui/separator";
import { DarkModeButton } from "../dark-mode-button";
import { ThemeSwitcher } from "../theme-switcher";
import LocalClock from "../sections/1_Hero/local-clock";
import { scrollEffect, scrollToSection, sectionEffect } from "./utils";
import ProfileIcon from '@public/profile_logo_white.svg'

export const NavigationDrawer = () => {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const anchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollEffect(setIsScrolled, { type: "drawer", anchorRef });
  }, []);

  useEffect(() => {
    sectionEffect(setActiveSection);
  }, []);

  return (
    <Drawer 
      open={open}
      onOpenChange={setOpen}
      swipeDirection="right"
    >
      <div
        ref={anchorRef}
        className="flex items-center sm:hidden h-10 w-10 shrink-0"
      >
        <DrawerTrigger
          render={
            <Button
              variant={"outline"}
              className={cn(
                "inline-flex sm:hidden gap-3 transition-all duration-600 ease-in-out",
                isScrolled && [
                  "fixed z-30 top-6 right-0 rounded-r-none border-r-0 pl-3 pr-4 py-5 shadow-md/20 shadow-primary",
                  "animate-in fade-in slide-in-from-right-4",
                ],
              )}
            >
              <MenuIcon className="size-6"/>
            </Button>
          }
        />
      </div>

      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle className="text-heading-3! flex gap-4 justify-between items-center">
            <span>Menu</span>
            <span
              className="block size-10 transition-colors bg-foreground"
              style={{
                maskImage: `url(${ProfileIcon.src})`,
                maskRepeat: 'no-repeat',
                maskPosition: 'center',
                maskSize: 'contain',
              }}
            />
          </DrawerTitle>
        </DrawerHeader>

        <div className="flex flex-col gap-4 p-4 text-heading-3 font-normal">
          <Separator />
          {navItems.map((nav) => {
            const targetId = nav.url.replace("#", "");
            const isActive = activeSection === targetId;

            return (
              <Link
                key={nav.label}
                href={nav.url}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveSection(targetId);
                  setOpen(false);
                  requestAnimationFrame(() => scrollToSection(nav.url));
                }}
                className={cn(
                  "transition-colors duration-300",
                  isActive
                    ? "font-semibold text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <p className="">{nav.label}</p>
              </Link>
            );
          })}
        </div>

        <DrawerFooter>
          <div className="flex gap-4 items-center justify-between">
            <span>Mode</span>
            <DarkModeButton />
          </div>

          <div className="flex gap-4 items-center justify-between">
            <span>Color Theme</span>
            <ThemeSwitcher />
          </div>

          <Separator />
          <LocalClock />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};