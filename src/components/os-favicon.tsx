'use client';

import { useEffect } from "react";

const LIGHT_ICON_URL = "/profile_logo_white.svg";
const DARK_ICON_URL = "/profile_logo_black.svg";
const FAVICON_ELEMENT_ID = "os-theme-favicon";

export function OsFavicon() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyFavicon = (isDark: boolean) => {
      const targetHref = isDark ? LIGHT_ICON_URL : DARK_ICON_URL;

      const existingManaged = document.getElementById(FAVICON_ELEMENT_ID);
      if (existingManaged) {
        existingManaged.remove();
      }

      const link = document.createElement("link");
      link.id = FAVICON_ELEMENT_ID;
      link.rel = "icon";
      link.type = "image/svg+xml";
      link.sizes = "any";
      link.href = targetHref;
      document.head.appendChild(link);
    };

    applyFavicon(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      applyFavicon(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return null;
}
