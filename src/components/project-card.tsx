import { Project } from "@/lib/data-types";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowUpRightIcon, GitCompareArrows } from "lucide-react";

export const ProjectCard = ({ key, data }: { key: number; data: Project }) => {
  return (
    <Card key={key} className="max-w-md shadow-md">
      <CardContent className="space-y-4">
        <h4 className="text-body-semibold text-secondary">
          {data.project_name}
        </h4>
        <p className="text-muted-foreground">{data.description}</p>
        <div className="flex gap-2 justify-between items-center">
          <span>{data.tech_stack}</span>
          <span>
            <a href={data.github_link}>
              <Button variant={'ghost'}>
                <GitCompareArrows />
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
