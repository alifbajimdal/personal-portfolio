import { SectionWrapper } from "../section-wrapper"
import { Button } from "../ui/button"

export const ContactSection = () => {
  return (
    <SectionWrapper divClassName="gap-6!" sectionId="contact">
      <h2 className="text-heading-2 text-secondary text-center">
        Get In Touch
      </h2>
      <p className="text-body-semibold text-center max-w-lg">
        I&apos;m open to discussing frontend development opportunities and interesting projects.
      </p>
      <Button variant={'outline'} className='px-10 py-5 hover:bg-secondary hover:text-background text-body-semibold text-secondary'>
        Send me an email
      </Button>
    </SectionWrapper>
  )
}