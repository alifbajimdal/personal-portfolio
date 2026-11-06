import HeroSection from "@/components/sections/1_Hero";
import AboutSection from "@/components/sections/2_About";
import { ExperienceSection } from "@/components/sections/3_Experience";
import { ProjectSection } from "@/components/sections/4_Projects";
import { EducationSection } from "@/components/sections/5_Educations";
import { ContactSection } from "@/components/sections/6_Contact";
import { AppFooter } from "@/components/sections/7_Footer";

export default function Home() {
  return (
    <>
      <HeroSection/>
      <AboutSection/>
      <ExperienceSection/>
      <ProjectSection/>
      <EducationSection/>
      <ContactSection/>
      <AppFooter/>
    </>
  );
}
