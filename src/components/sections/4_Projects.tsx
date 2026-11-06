import { ProjectItems } from "@/lib/text-content"
import { SectionWrapper } from "../section-wrapper"
import Image from "next/image"
import { Card, CardContent } from "../ui/card"
import { Button } from "../ui/button"
import { ArrowUpRightIcon, GitCompareArrows } from "lucide-react"
import { ProjectCard } from "../project-card"

export const ProjectSection = () => {
  const selectedProj = ProjectItems.slice(0, 3);
  const anotherProj = ProjectItems.slice(3);

  function evenIndex(i: number): boolean {
    const even: boolean = (i + 1) % 2 === 0;
    return even 
  }

  return (
    <SectionWrapper>
      <h2 className="text-heading-2 text-secondary text-center">
        Selected Project
      </h2>

      <div className="w-full space-y-24">
        {selectedProj.map((proj, index) => (
          <div key={index} className={`
            relative flex w-full items-center justify-between
            ${evenIndex(index) ? 'flex-row-reverse' : 'flex-row'}
          `}>
            <div className="relative max-w-2xl w-2xl flex-none aspect-5/3 overflow-hidden">
              <Image
                src={proj.image_src}
                alt={`project_${index + 1}`}
                fill
                className="rounded-lg object-cover"
              />
            </div>

            <div className={`
              absolute flex flex-col gap-4 max-w-2xl z-10
              ${evenIndex(index) ? 'left-0 items-start' : 'right-0 items-end'}
            `}>
              <h3 className="text-heading-3 text-secondary">
                {proj.project_name}
              </h3>
              <Card className="shadow-md">
                <CardContent className="text-muted-foreground">
                  {proj.summary}
                </CardContent>
              </Card>
              <span>
                <p>
                  Tech Stack: 
                </p>
                {proj.tech_stack.map((tech) => (
                  <span key={tech}>
                    {tech}
                  </span>
                ))}
              </span>
              <div className="flex gap-2">
                <a href={proj.github_link}>
                  <Button variant={'outline'}>
                    <GitCompareArrows/>
                  </Button>
                </a>
                {proj.project_url && (
                  <a href={proj.project_url}>
                    <Button variant={'outline'}>
                      Go to website <ArrowUpRightIcon/>
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-heading-3 text-secondary text-center">
        Another Project
      </h3>
      <div className="flex gap-4 justify-center">
        {anotherProj.map((proj, index) => (
          <ProjectCard key={index} data={proj}/>
        ))}
      </div>
      <Button 
        variant={'outline'}
        className='px-8 py-4'  
      >
        See more projects
      </Button>
    </SectionWrapper>
  )
}