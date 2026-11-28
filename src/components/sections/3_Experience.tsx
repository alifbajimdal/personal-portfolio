import { ExperienceItems } from "@/lib/text-content";
import Image from "next/image";
import { SectionWrapper } from "../common/section-wrapper";
import { TechBadge } from "../common/tech-badge";
import { formatDate } from "@/lib/format-date";

export const ExperienceSection = () => {
  return (
    <SectionWrapper sectionId="experience">
      <h2 className="text-heading-2 text-secondary text-center">Experience</h2>

      <div className="w-full max-w-7xl space-y-6">
        {ExperienceItems.map((exp, index) => (
          <div key={index} className="flex gap-6 items-start">
            <span>
              <Image
                src={exp.logo_src}
                alt={`logo_company_${index}`}
                width={50}
                height={50}
              />
            </span>

            <div className="space-y-6 w-full">
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <span className="space-y-1">
                  <h4 className="text-body-semibold">{exp.company_name}</h4>
                  <span>{exp.position}</span>
                </span>

                <span className="md:text-end space-y-1">
                  <p>{exp.place}</p>
                  <p>{formatDate(exp.start_date)} - {exp.end_date ? formatDate(exp.end_date) : 'Present'}</p>
                </span>
              </div>

              <div className="flex flex-col-reverse md:flex-row gap-6 justify-between">
                <div className="text-muted-foreground space-y-4">
                  <p>{exp.description}</p>
                  <ol className="list-disc grid grid-cols-1 lg:grid-cols-2 ml-8">
                    {exp.additional_desc.map((item, index) => (
                      <li key={index}>
                        {item}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex flex-wrap md:justify-end gap-2 md:max-w-xs h-fit">
                  {exp.tech_stack.map((tech) => {
                    if (tech?.icons) return (
                      <TechBadge
                        key={tech?.name}
                        icons={tech?.icons}
                        name={tech?.name ?? ''}
                      />
                    )}
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};
