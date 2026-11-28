import { Project } from "@/lib/data-types";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { ArrowUpRightIcon, DotIcon } from "lucide-react";
import { AppTooltip } from "../../common/app-tooltip";

export const ProjectCard = ({ data }: { data: Project }) => {
  return (
    <Card className="max-w-md shadow-md">
      <CardContent className="flex flex-col gap-4 justify-between h-full">
        <h4 className="text-body-semibold text-secondary">
          {data.project_name}
        </h4>
        <div className="text-muted-foreground space-y-4">
          {data.summary.map((desc, i) => (
            <p key={i}>
              {desc}
            </p>
          ))}
        </div>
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
          <AppTooltip tip="This project URL is currently unavailable" isDisabled={!!data.project_url}>
            <a
              target="_blank"
              rel="nooopener noreferrer" 
              href={data.project_url} 
              className="text-secondary bg-transparent"
            >
              <Button variant={'ghost'} disabled={!data.project_url}>
                <ArrowUpRightIcon />
              </Button>
            </a>
          </AppTooltip>
        </div>
      </CardContent>
    </Card>
  );
};
