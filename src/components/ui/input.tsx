import { cn } from "@/lib/utils";

export default function Input(
  props: React.InputHTMLAttributes<HTMLInputElement> & {
    className?: string;
  }
) {
  const { className, ...rest } = props;

  return (
    <input
      className={cn(
        "block w-full rounded border border-gray-300 px-3 py-2 text-base outline-none focus:border-primary focus:ring-1 focus:ring-primary",
        className
      )}
      {...rest}
    />
  );
}


