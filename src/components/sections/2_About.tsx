import { AboutParagraph } from "@/lib/text-content";
import Highlight from "../common/highlight-text";
import Image from "next/image";
import { SectionWrapper } from "../common/section-wrapper";
import { ProfilePhoto } from "@/lib/assets_import/images";

export default function AboutSection() {
  return (
    <SectionWrapper divClassName="flex-col-reverse! lg:flex-row!" sectionId="about">
      <div className="flex-2 space-y-8">
        <h3 className="text-heading-3">
          Translating <Highlight>design systems</Highlight> into thoughtful, <Highlight>functional interfaces</Highlight>.
        </h3>
        {AboutParagraph.map((text, index) => (
          <p key={index} className="text-muted-foreground">
            {text}
          </p>
        ))}
      </div>
      <div className="relative w-full lg:flex-1 max-w-75 lg:max-w-none aspect-square overflow-hidden shrink-0">
        <Image
          src={ProfilePhoto}
          alt="Profile-Photo"
          fill
          sizes="(max-width: 768px) 100vw 256px"
          className="border rounded-full object-cover shadow-sm"
        />
      </div>
    </SectionWrapper>
  )
}