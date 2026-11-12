import { ProjectItems } from "@/lib/text-content";
import { SectionWrapper } from "../section-wrapper";

import { Button } from "../ui/button";
import { ProjectCard } from "../project-card";
import { SelectedProjectMapper } from "../selected-project-mapper";

export const ProjectSection = () => {
  const selectedProj = ProjectItems.slice(0, 3);
  const anotherProj = ProjectItems.slice(3);

  return (
    <SectionWrapper sectionId="project">
      <h2 className="text-heading-2 text-secondary text-center">
        Selected Project
      </h2>

      <SelectedProjectMapper project={selectedProj}/>

      <div className="flex flex-col gap-8 items-center mt-12">
        <h3 className="text-heading-3 text-secondary text-center">
          Another Project
        </h3>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          {anotherProj.map((proj, index) => (
            <ProjectCard key={index} data={proj} />
          ))}
        </div>
        <Button variant={"outline"} className="px-8 py-4">
          See more projects
        </Button>
      </div>
    </SectionWrapper>
  );
};
