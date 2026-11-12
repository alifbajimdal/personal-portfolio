import { ReactNode } from "react"

interface Props {
  children: ReactNode
  sectionClassName?: string
  divClassName?: string
  sectionId?: string
}

export const SectionWrapper = ({
  children,
  sectionClassName,
  divClassName,
  sectionId,
}: Props) => {
  return (
    <section className={`flex justify-center px-8 py-24 ${sectionClassName}`} id={sectionId}>
      <div className={`
        flex flex-col w-full max-w-6xl gap-12 items-center
        ${divClassName}
      `}>
        {children}
      </div>
    </section>
  )
}