import { TechType } from "./data-types";
import{ AxiosIcon, FigmaIcon, NextIcon, ReactIcon, TailwindIcon, TanstackIcon, TypescriptIcon, ViteIcon } from "./tech-icons";

const tech = [
  {
    icons: TypescriptIcon,
    name: 'TypeScript',
  },
  {
    icons: ReactIcon,
    name: 'React',
  },
  {
    icons: NextIcon,
    name: 'NextJS',
  },
  {
    icons: ViteIcon,
    name: 'Vite',
  },
  {
    icons: TailwindIcon,
    name: 'Tailwind CSS',
  },
  {
    icons: FigmaIcon,
    name: 'Figma',
  },
  {
    icons: TanstackIcon,
    name: 'Tanstack',
  },
  {
    icons: AxiosIcon,
    name: 'Axios',
  },
] as const satisfies readonly TechType[]

type TechName = (typeof tech)[number]['name']

export function techFinder (techName: TechName): TechType | undefined {
  return tech.find((item) => item.name === techName)
}