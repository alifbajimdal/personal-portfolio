import { ReactNode } from "react";

export default function Highlight({children}: {children: ReactNode}) {
  return (
    <span className="text-secondary">
      {children}
    </span>
  )
}