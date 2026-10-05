import Image from "next/image";
import NextImage from './../../../public/next.svg';
import NavigationBar from "../navigation-bar";

export default function HeroSection() {
  return (
    <section 
      id="hero"
      className="relative flex flex-col-reverse lg:flex-row lg:items-center w-full h-dvh"
    >
      <div className="space-y-12">
        <div className="flex gap-4">
          LOGO
        </div>
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-heading-1">
              Heading One
            </h1>
            <h3 className="text-heading-3">
              Sub-Heading 
            </h3>
          </div>

          <p className="text-body-semibold">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt ut laboriosam odio?
          </p>
        </div>
      </div>

      <Image
        src={NextImage}
        alt="placeholder image"
      />

      <NavigationBar/>
    </section>
  )
}