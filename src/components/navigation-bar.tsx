import { HomeIcon } from "lucide-react";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import Link from "next/link";

const navItems = [
  {
    label: 'About',
    url: '/',
  },
  {
    label: 'Experience',
    url: '/',
  },
  {
    label: 'Projects',
    url: '/',
  },
  {
    label: 'Contact',
    url: '/',
  },
];

const NavigationBar = () => {
  return (
    <div className="flex justify-center sticky top-10 z-50">
      <Card className="flex-row items-center justify-center gap-6 w-fit px-6 py-3">
        <HomeIcon/>
        <Separator orientation="vertical"/>
        <div className="flex gap-6">
          {navItems.map((item) => (
            <Link key={item.label} href={item.url}>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default NavigationBar;