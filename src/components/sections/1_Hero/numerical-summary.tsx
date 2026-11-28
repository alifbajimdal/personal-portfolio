// import { ExperienceItems } from "@/lib/text-content";
import { ExperienceItems, ProjectItems } from "@/lib/text-content";
import { Separator } from "../../ui/separator";
import { techList } from "@/lib/tech-record";
import { formatMinimumYears, getTotalExpMonths } from "@/lib/format-date";

interface Summary {
  value: string | number;
  label: string;
}

const exp = getTotalExpMonths(ExperienceItems);

const summaries: Summary[] = [
  {
    value: formatMinimumYears(exp),
    label: 'Years Experience',
  },
  {
    value: ProjectItems.length,
    label: 'Projects Contributed',
  },
  {
    value: techList.length,
    label: 'Tech Used',
  },
]

export const NumericalSummary = () => {
  return (
    <div className="flex flex-row lg:flex-col gap-6 text-start lg:text-end items-start lg:items-end">
      {summaries.map((item, index) => (
        <div key={index} className="flex gap-6 w-24 md:w-auto">
          <div className="space-y-0.5">
            <h4 className="text-heading-3 text-secondary">
              {item.value}
            </h4>
            <p className="text-small text-muted-foreground">
              {item.label}
            </p>
          </div>
          
          <Separator 
            orientation="vertical" 
            className={index !== summaries.length - 1 ? '' : 'hidden lg:block'}
          />
        </div>
      ))}
    </div>
  )
}