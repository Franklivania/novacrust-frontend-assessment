import { cn } from "@/lib/utils";


export default function Label({className, children, ...props}: React.LabelHTMLAttributes<HTMLLabelElement> & {children: React.ReactNode}) {
  return (
    <label className={cn("text-base font-outfit font-medium text-primary", className)} {...props}>
      {children}
    </label>
  )
}
