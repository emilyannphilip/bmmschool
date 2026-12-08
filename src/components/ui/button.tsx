import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva("button", {
  variants: {
    variant: {
      primary: "button--primary",
      outline: "button--outline",
      gold: "button--gold",
      light: "button--light",
      ghost: "button--ghost",
    },
    size: { default: "", small: "button--small", icon: "button--icon" },
  },
  defaultVariants: { variant: "primary", size: "default" },
});

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, type, ...props }: ButtonProps) {
  const Element = asChild ? Slot : "button";
  return <Element type={asChild ? undefined : type ?? "button"} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
