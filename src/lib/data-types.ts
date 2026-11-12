import { StaticImageData } from "next/image"

export type TechType = {
  icons: StaticImageData,
  name: string,
}

export type Experience = {
  logo_src: StaticImageData | string,
  company_name: string,
  position: string,
  place: string,
  start_date: string,
  end_date: string,
  description: string,
  additional_desc: string[],
  tech_stack: TechType[],
}

export type Project = {
  project_name: string,
  image_src: StaticImageData | string,
  summary: string,
  description: string,
  tech_stack: TechType[],
  github_link: string,
  project_url?: string,
}

export type Education = {
  title: string,
  institution: string,
  logo_src: StaticImageData | string,
  start_date: string,
  end_date: string,
  grade?: string,
}