"use client";
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

export const Form = ({ className, ...props }: React.HTMLAttributes<HTMLFormElement>) => (
  <form className={cn("grid gap-4", className)} {...props} />
);

export const FormField = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("grid gap-2", className)} {...props} />
);

export const FormLabel = ({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) => (
  <label className={cn("text-sm font-medium text-slate-700", className)} {...props} />
);

export const FormDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("text-xs text-slate-500", className)} {...props} />
);

export const FormMessage = ({ asChild, className, ...props }: React.HTMLAttributes<HTMLParagraphElement> & { asChild?: boolean }) => {
  const Comp = asChild ? Slot : "p";
  return <Comp role="alert" aria-live="polite" className={cn("text-sm text-red-600", className)} {...props} />;
};

