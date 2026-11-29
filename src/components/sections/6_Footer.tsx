import { DotIcon } from "lucide-react";
import { SectionWrapper } from "../common/section-wrapper";
import { SocmedItems } from "@/lib/text-content";
import { Button } from "../ui/button";
import { mailtoURL } from "@/lib/email-template";

export const AppFooter = () => {
  return (
    <footer className="px-6 py-2">
      <SectionWrapper sectionClassName="py-4!" divClassName="gap-6!" sectionId="contact">
        <h2 className="text-heading-2 text-secondary text-center">
          Get in Touch
        </h2>
        <p className="text-body-semibold text-center max-w-lg">
          I&apos;m open to discussing frontend development opportunities and
          interesting projects.
        </p>
        <a href={mailtoURL}>
          <Button
            variant={"outline"}
            className="px-8 py-5 hover:bg-secondary dark:hover:bg-secondary/90 hover:text-background text-body-semibold text-secondary"
          >
            Send me an email
          </Button>
        </a>

        <ol className="flex gap-2 py-6">
          {SocmedItems.filter((item) => item.socmed_name !== 'Gmail').map((item) => (
            <li
              key={item.socmed_name}
              className="border rounded-full p-2 border-input"
            >
              <a 
                target="_blank"
                rel="noopener noreferrer"
                href={item.url} 
                className="flex gap-2"
              >
                <span
                  className="block size-6 transition-colors bg-foreground hover:bg-secondary"
                  style={{
                    maskImage: `url(${item.icons.src})`,
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                  }}
                />
              </a>
            </li>
          ))}
        </ol>
      </SectionWrapper>

      <div className="space-y-2 text-small text-muted-foreground">
        <div className="w-full h-px bg-muted-foreground" />
        <div className="flex flex-col-reverse lg:flex-row lg:gap-4 justify-between items-center">
          <h6>@2026.All Rights Reserved</h6>
          <div className="flex gap-1 items-center">
            <h6>Built using React and NextJS</h6>
            <DotIcon />
            <a
              target="_blank"
              rel="noopener noreferrer" 
              href="https://github.com/alifbajimdal/website-portfolio"
            >
              See this repository
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
