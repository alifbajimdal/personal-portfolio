'use client';

import { ChevronDownIcon } from "lucide-react"
import { Button } from "./ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { useEffect, useSyncExternalStore } from "react";
import { ThemeOption, themeOptions } from "@/lib/theme-colors";
import { getServerSnapshot, getStoredTheme, setThemeColor, themeSubscribe } from "./theme-utils";

export const ThemeSwitcher = () => {
  const selectedColor = useSyncExternalStore(
    themeSubscribe,
    getStoredTheme,
    getServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.style.setProperty("--primary", selectedColor.value);
  }, [selectedColor.value]);

  const handleChange = (color: ThemeOption) => {
    setThemeColor(color);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={
        <Button variant={'outline'} className='border-input'>
          <span 
            className="size-4 rounded-full" 
            style={{
              backgroundColor: selectedColor.value
            }}
          />
          <ChevronDownIcon className="text-foreground"/>
        </Button>
      }/>
      <DropdownMenuContent className='grid grid-flow-col grid-rows-2 auto-cols-max w-fit min-w-fit' align="end">
        {themeOptions.map((theme) => (
          <DropdownMenuItem 
            key={theme.name}
            className='justify-center'
            onClick={() => handleChange(theme)}  
          >
            <span 
              className="size-5 rounded-full"
              style={{
                backgroundColor: theme.value
              }}
            />
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}