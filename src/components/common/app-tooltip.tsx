import { ReactElement } from "react"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"

interface Props {
  children: ReactElement;
  tip: string;
  isDisabled?: boolean
}

export const AppTooltip = ({children, tip, isDisabled}: Props) => {
  return (
    <Tooltip disabled={isDisabled}>
      <TooltipTrigger render={children} className='bg-popover'/>
      <TooltipContent side="bottom" className='text-foreground'>
        <p>{tip}</p>
      </TooltipContent>
    </Tooltip>
  )
}