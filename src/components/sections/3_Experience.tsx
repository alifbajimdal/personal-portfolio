import { ExperienceItems } from "@/lib/text-content";
import Image from "next/image";
import { SectionWrapper } from "../section-wrapper";

export const ExperienceSection = () => {
  return (
    <SectionWrapper>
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
                className="border border-red"
              />
            </span>

            <div className="space-y-6 w-full">
              <div className="flex justify-between gap-8">
                <span>
                  <h4 className="text-body-semibold">{exp.company_name}</h4>
                  <span>{exp.position}</span>
                </span>

                <span className="text-end">
                  <p>{exp.place}</p>
                  <p>{exp.start_date} - {exp.end_date}</p>
                </span>
              </div>

              <div className="flex gap-6 justify-between">
                <div className="text-muted-foreground space-y-4">
                  <p>{exp.description}</p>
                  <ol className="list-disc grid grid-cols-2 ml-8">
                    {exp.additional_desc.map((item, index) => (
                      <li key={index}>
                        {item}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-2">
                  <p>Tech Stack:</p>
                  <div className="flex gap-2">
                    {exp.tech_stack.map((tech) => (
                      <span key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};
