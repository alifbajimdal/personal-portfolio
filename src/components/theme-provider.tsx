'use client';

import { ComponentProps, useRef } from "react";
import { ThemeProvider as NextThemeProvider } from "next-themes";
import { useServerInsertedHTML } from "next/navigation";
import { themeInitScript } from "@/lib/theme-colors";

export function ThemeProvider({children, ...props}: ComponentProps<typeof NextThemeProvider>) {
  const isInserted = useRef(false);

  useServerInsertedHTML(() => {
    if (isInserted.current) return null;
    isInserted.current = true;
    return (
      <script
        id="theme-color-init"
        dangerouslySetInnerHTML={{ __html: themeInitScript }}
      />
    );
  });

  return (
    <NextThemeProvider {...props}>
      {children}
    </NextThemeProvider>
  )
}