import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition disabled:opacity-60",
  { variants: { variant: {
    default: "bg-primary text-primary-foreground hover:bg-teal-900",
    outline: "border border-border text-foreground hover:bg-teal-50",
    light: "border border-white/35 text-white hover:bg-white/10",
  } }, defaultVariants: { variant: "default" } }
);

export function Button({ asChild = false, className, variant, ...props }) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonVariants({ variant }), className)} {...props} />;
}
