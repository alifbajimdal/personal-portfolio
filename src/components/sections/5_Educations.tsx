import { EducationItems } from "@/lib/text-content"
import { SectionWrapper } from "../common/section-wrapper"
import Image from "next/image"

export const EducationSection = () => {
  return (
    <SectionWrapper divClassName="md:flex-row! justify-around" sectionId="education">
      <h2 className="text-heading-2 text-primary text-center">
        Education
      </h2>

      <div className="space-y-12">
        {EducationItems.map((edu, index) => (
          <div key={index} className="grid grid-cols-[1fr_4fr] gap-4">
            <span>
              <Image
                src={edu.logo_src}
                alt={`logo_edu_${index}`}
                width={50}
                height={50}
                className="object-contain h-auto w-auto"
              />
            </span>

            <div className="space-y-2">
              <h4 className="text-body-semibold">
                {edu.title}
              </h4>
              <div className="text-muted-foreground space-y-1">
                <p>
                  {edu.institution}
                </p>
                {edu.grade && (
                  <p>
                    GPA: {edu.grade}
                  </p>
                )}
                <p>
                  {edu.start_date} - {edu.end_date}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}