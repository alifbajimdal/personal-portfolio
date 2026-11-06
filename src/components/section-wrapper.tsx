import { ReactNode } from "react"

interface Props {
  children: ReactNode
  divClassName?: string
}

export const SectionWrapper = ({
  children,
  divClassName,
}: Props) => {
  return (
    <section className="flex justify-center px-8 py-24">
      <div className={`
        flex flex-col w-full max-w-7xl gap-12 items-center
        ${divClassName}
      `}>
        {children}
      </div>
    </section>
  )
}