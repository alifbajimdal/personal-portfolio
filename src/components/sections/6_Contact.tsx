import { SectionWrapper } from "../section-wrapper"
import { Button } from "../ui/button"

export const ContactSection = () => {
  return (
    <SectionWrapper>
      <h2 className="text-heading-2 text-secondary text-center">
        Get In Touch
      </h2>
      <p className="text-body-semibold text-center max-w-lg">
        I&apos;m open to discussing frontend development opportunities and interesting projects.
      </p>
      <Button variant={'outline'}>
        Send me an email
      </Button>
    </SectionWrapper>
  )
}