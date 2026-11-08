import Link from "next/link";
import NavigationBar from "../navigation-bar";
import WhatsappLogo from "@public/whatsapp-logo.svg";
import GithubLogo from "@public/github-logo.svg";
import LinkedinLogo from "@public/linkedin-logo.svg";
import InstagramLogo from "@public/instagram-logo.svg";
import EmailLogo from "@public/email-logo.svg";
import { Button } from "../ui/button";
import Highlight from "../highlight-text";
import { FileTextIcon } from "lucide-react";

const socmedItems = [
  {
    icons: WhatsappLogo,
    tooltip: "WhatsApp",
    url: "https://wa.me/+6287785338563",
  },
  {
    icons: LinkedinLogo,
    tooltip: "LinkedIn",
    url: "https://linkedin.com/farras-alif-daffa",
  },
  {
    icons: EmailLogo,
    tooltip: "Gmail",
    url: "mailto:farras.alifdaffa@gmail.com",
  },
  {
    icons: GithubLogo,
    tooltip: "GitHub",
    url: "https://github.com/alifbajimdal",
  },
  {
    icons: InstagramLogo,
    tooltip: "Instagram",
    url: "https://instagram.com/faros.adf",
  },
];

export default function HeroSection() {
  return (
    <section id="hero" className="relative h-dvh px-12 py-24 overflow-hidden">
      <div className="space-y-12 relative lg:left-72 right-0 h-full flex flex-col justify-between">
        <div className="flex gap-6">
          {socmedItems.map((item, index) => (
            <Link key={index} href={item.url}>
              <span
                className="block size-6 transition-colors bg-black hover:bg-secondary"
                style={{
                  maskImage: `url(${item.icons.src})`,
                  maskRepeat: 'no-repeat',
                  maskPosition: 'center',
                  maskSize: 'contain',
                }}
              />
            </Link>
          ))}
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-heading-1">
              <Highlight>Farras</Highlight> Alif Daffa&apos;
            </h1>
            <h3 className="text-heading-3">Front-End Web <Highlight>Developer</Highlight></h3>
          </div>

          <p className="text-body-semibold">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt ut
            laboriosam odio?
          </p>

          <Button 
            variant={'outline'}
            className='text-secondary px-6 py-4 hover:bg-secondary hover:text-background'
          >
            <FileTextIcon/> View My CV
          </Button>
        </div>
        <div />
      </div>
      <NavigationBar />
    </section>
  );
}
