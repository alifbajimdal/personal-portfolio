import Image, { StaticImageData } from "next/image"

interface Props {
  icons: StaticImageData,
  name: string,
}

export const TechBadge = ({icons, name}: Props) => {
  return (
    <div className="flex gap-x-2 items-center border border-border rounded-full px-2 py-1 h-fit">
      <Image
        src={icons}
        alt={`tech_${name}`}
        width={16}
        height={16}
        className="object-cover shrink-0"
      />
      <p className="text-small text-muted-foreground">
        {name}
      </p>
    </div>
  )
}