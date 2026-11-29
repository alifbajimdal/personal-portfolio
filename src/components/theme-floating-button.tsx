"use client";

import { PaletteIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { useEffect, useState } from "react";
import { scrollEffect } from "./navigation/utils";
import { cn } from "cn";
import { DarkModeButton } from "./dark-mode-button";
import { ThemeSwitcher } from "./theme-switcher";

export const ThemeFloatingButton = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollEffect(setIsScrolled);
  }, []);

  if (!isScrolled) return null;

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            className={cn(
              "hidden",
              isScrolled && [
                "sm:flex bg-secondary fixed bottom-14 right-6 rounded-full p-3 z-30 shadow-lg/20 hover:bg-secondary/80 size-fit",
                "animate-in fade-in slide-in-from-right-2 duration-600 ease-in-out"
              ]
            )}
          >
            <PaletteIcon className="size-6" />
          </Button>
        }
      />
      <PopoverContent 
        align="end" 
        side="top"
        className='w-56 shadow-md'
        positionMethod="fixed"
      >
        <div className="flex gap-4 items-center justify-between">
          <span>Mode</span>
          <DarkModeButton />
        </div>

        <div className="flex gap-4 items-center justify-between">
          <span>Color Theme</span>
          <ThemeSwitcher />
        </div>
      </PopoverContent>
    </Popover>
  );
};
