import { cn } from "@/app/lib/utils";
import * as React from "react";
import { fieldSurfaceClassName } from "../field-styles";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldSurfaceClassName,
        "resize-none flex field-sizing-content min-h-13 w-full px-4 py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
