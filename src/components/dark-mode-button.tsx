'use client';

import { useTheme } from "next-themes"
import { Button } from "./ui/button"
import { useSyncExternalStore } from "react";
import { ChevronDownIcon, MonitorIcon, MoonIcon, SunMediumIcon } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";

const emptySubscribe = () => () => {}

const modeOptions = [
  {
    mode: 'Light',
    icon: <SunMediumIcon/>,
  },
  {
    mode: 'Dark',
    icon: <MoonIcon/>,
  },
  {
    mode: 'System',
    icon: <MonitorIcon/>,
  },
]

export const DarkModeButton = () => {
  const { theme, setTheme } = useTheme();
  
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )

  if (!mounted) {
    return <Button variant={'outline'} disabled>Theme</Button>
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={
        <Button 
          variant={'outline'} 
          className='text-foreground gap-2 border-input'
        >
          {theme === 'light' ? (
            <>
              <SunMediumIcon/> Light
            </>
          ) : theme === 'dark' ? (
            <>
              <MoonIcon/> Dark
            </>
          ) : (
            <>
              <MonitorIcon/> System
            </>
          )}
          <ChevronDownIcon/>
        </Button>
      }/>

      <DropdownMenuContent align="end" className='space-y-2'>
        {modeOptions.map((opt) => (
          <DropdownMenuItem 
            key={opt.mode}
            onClick={() => setTheme(opt.mode.toLowerCase())}
          >
            {opt.icon} {opt.mode}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}