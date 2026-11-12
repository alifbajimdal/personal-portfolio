import GithubIcon from '@public/github-logo.svg'
import { Project } from "@/lib/data-types";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowUpRightIcon, DotIcon } from "lucide-react";

export const ProjectCard = ({ data }: { data: Project }) => {
  return (
    <Card className="max-w-md shadow-md">
      <CardContent className="space-y-4">
        <h4 className="text-body-semibold text-secondary">
          {data.project_name}
        </h4>
        <p className="text-muted-foreground">{data.description}</p>
        <div className="flex gap-2 justify-between items-center">
          <div className='flex flex-wrap gap-1 text-muted-foreground text-small'>
            {data.tech_stack.map((tech, index) => (
              <span key={index} className='flex gap-1 items-center'>
                <p>
                {tech.name}
                </p>
                {index + 1 !== data.tech_stack.length && (
                  <DotIcon/>
                )}
              </span>
            ))}
          </div>
          <span className='flex gap-1 w-fit'>
            <a href={data.github_link}>
              <Button variant={'ghost'}>
                <span
                  className="block size-5 transition-colors bg-muted-foreground"
                  style={{
                    maskImage: `url(${GithubIcon.src})`,
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                  }}
                />
              </Button>
            </a>
            <a href={data.project_url}>
              <Button variant={'ghost'}>
                <ArrowUpRightIcon />
              </Button>
            </a>
          </span>
        </div>
      </CardContent>
    </Card>
  );
};
