import Image from "next/image";
import { ArrowUpRightIcon } from "lucide-react";
import { Card, CardContent } from "../../ui/card";
import { Project } from "@/lib/data-types";
import { Button } from "../../ui/button";
import { AppTooltip } from "../../common/app-tooltip";

interface Props {
  project: Project[];
}

export const SelectedProjectMapper = ({ project }: Props) => {
  function evenIndex(i: number): boolean {
    const even: boolean = (i + 1) % 2 === 0;
    return even;
  }

  return (
    <div className="w-full space-y-24">
      {project.map((proj, index) => (
        <div
          key={index}
          className={`
            relative flex flex-col w-full items-center justify-between gap-4
            ${evenIndex(index) ? "lg:flex-row-reverse" : "lg:flex-row"}
          `}
        >
          <div className="relative max-w-2xl w-full lg:w-2xl flex-none aspect-video overflow-hidden border border-border rounded-lg bg-muted-foreground">
            <Image
              src={proj.image_src}
              alt={`project_${index + 1}`}
              fill
              sizes="(max-width: 672px) 100vw 672px"
              className="rounded-lg object-cover"
            />
          </div>

          <div
            className={`
              lg:absolute flex flex-col gap-4 lg:gap-6 max-w-xl z-10 items-center text-center
              ${evenIndex(index) ? "lg:left-0 lg:items-start lg:text-start" : "lg:right-0 lg:items-end lg:text-end"}
            `}
          >
            <h3 className="text-heading-3 text-primary max-w-md">
              {proj.project_name}
            </h3>
            <Card className="shadow-lg">
              <CardContent className="text-muted-foreground space-y-4">
                {proj.summary.map((desc, i) => (
                  <p key={i}>
                    {desc}
                  </p>
                ))}
              </CardContent>
            </Card>
            <div className="flex gap-4">
              {proj.tech_stack.map((tech) => (
                <AppTooltip key={tech.name} tip={tech.name}>
                  <Card className="py-2! shadow-sm">
                    <CardContent className="px-2!">
                      <Image
                        src={tech.icons}
                        alt={`tech_project_${tech.name}`}
                        width={24}
                        height={24}
                        />
                    </CardContent>
                  </Card>
                </AppTooltip>
              ))}
            </div>
            <AppTooltip tip="This project URL is currently unavailable" isDisabled={!!proj.project_url}>
              <a
                target="_blank"
                rel="noopener noreferrer" 
                href={proj.project_url || undefined}
                className="bg-transparent"
              >
                <Button 
                  variant={"outline"} 
                  className='dark:border-primary/50'
                  disabled={!proj.project_url}
                >
                  Go to website <ArrowUpRightIcon />
                </Button>
              </a>
            </AppTooltip>
          </div>
        </div>
      ))}
    </div>
  );
};
