import { navItems } from "@/lib/navigation-data";
import { Dispatch, RefObject, SetStateAction } from "react";

const HERO_EXIT_RATIO = 0.88;
const DRAWER_TOP_OFFSET = 16;

type ScrollTarget = 
  | { type: 'bar'}
  | {
      type: 'drawer';
      anchorRef: RefObject<HTMLElement | null>;
      topOffset?: number;
    }

export const scrollEffect = (
  setScroll: Dispatch<SetStateAction<boolean>>,
  target: ScrollTarget = { type: 'bar' },
) => {
  const hero = document.getElementById("hero");

  let threshold = window.innerHeight * HERO_EXIT_RATIO;
  let frame = 0;

  const update = () => {
    frame = 0;
    setScroll(window.scrollY >= threshold)
  }

  const schedule = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(update)
  }

  const measure = () => {
    if (target.type === 'drawer') {
      const anchor = target.anchorRef.current;
      const offset = target.topOffset ?? DRAWER_TOP_OFFSET;

      if (!anchor || anchor.getClientRects().length === 0) {
        threshold = Infinity;
      } else {
        const rect = anchor.getBoundingClientRect();
        threshold = rect.top + window.scrollY + offset;
      }
    } else if (!hero) {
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

  return () => {
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', measure);  
    if (frame) window.cancelAnimationFrame(frame);
  }
}

export const sectionEffect = (setSection: Dispatch<SetStateAction<string>>) => {
  const sections = navItems
      .map((item) => document.getElementById(item.url.replace("#", "")))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setSection(entry.target.id);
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
}

export function scrollToSection(url: string) {
  const targetId = url.replace('#', '');
  const target = document.getElementById(targetId);

  if (!target) return;

  history.pushState(null, "", url);

  target.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}