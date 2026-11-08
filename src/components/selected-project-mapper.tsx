import GithubIcon from "@public/github-logo.svg";
import Image from "next/image";
import { ArrowUpRightIcon } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Project } from "@/lib/data-types";
import { Button } from "./ui/button";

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
            relative flex w-full items-center justify-between
            ${evenIndex(index) ? "flex-row-reverse" : "flex-row"}
          `}
        >
          <div className="relative max-w-2xl w-2xl flex-none aspect-5/3 overflow-hidden">
            <Image
              src={proj.image_src}
              alt={`project_${index + 1}`}
              fill
              className="rounded-lg object-cover"
            />
          </div>

          <div
            className={`
              md:absolute flex flex-col gap-6 max-w-xl z-10
              ${evenIndex(index) ? "md:left-0 items-start text-start" : "md:right-0 items-end text-end"}
            `}
          >
            <h3 className="text-heading-3 text-secondary max-w-md">
              {proj.project_name}
            </h3>
            <Card className="shadow-md">
              <CardContent className="text-muted-foreground">
                {proj.summary}
              </CardContent>
            </Card>
            <div className="flex gap-6">
              {proj.tech_stack.map((tech) => (
                <span key={tech.name}>
                  <Image
                    src={tech.icons}
                    alt={`tech_project_${tech.name}`}
                    width={24}
                    height={24}
                  />
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <a href={proj.github_link}>
                <Button variant={"outline"}>
                  <span
                    className="block size-5 transition-colors bg-secondary"
                    style={{
                      maskImage: `url(${GithubIcon.src})`,
                      maskRepeat: "no-repeat",
                      maskPosition: "center",
                      maskSize: "contain",
                    }}
                  />
                </Button>
              </a>
              {proj.project_url && (
                <a href={proj.project_url}>
                  <Button variant={"outline"}>
                    Go to website <ArrowUpRightIcon />
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
