'use client';

import { ChevronDownIcon } from "lucide-react"
import { Button } from "./ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { useState } from "react";

interface Theme {
  name: string;
  value: string;
};

const themeOptions: Theme[] = [
  {
    name: 'Teal',
    value: '#14B8A6',
  },
  {
    name: 'Blue',
    value: '#1447e6',
  },
  {
    name: 'Red',
    value: '#fb2c36',
  },
  {
    name: 'Yellow',
    value: '#f0b100',
  },
  {
    name: 'Green',
    value: '#00a63e',
  },
  {
    name: 'Orange',
    value: '#ff8904',
  },
  {
    name: 'Purple',
    value: '#ad46ff',
  },
];

export const ThemeSwitcher = () => {
  const [selectedColor, setSelectedColor] = useState(themeOptions[0]);

  const handleChange = (color: typeof themeOptions[number]) => {
    setSelectedColor(color);

    document.documentElement.style.setProperty(
      '--secondary',
      color.value
    )
  }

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