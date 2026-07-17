import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Purpose: consistent horizontal rhythm across the whole site.
 * Responsibilities: max-width clamp + responsive side padding only.
 * Expected props: standard div props; `as` to render a semantic tag.
 * Future extensibility: dashboard pages reuse this for the same
 * horizontal alignment as marketing pages.
 */
interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
}

export function Container({ as: Tag = "div", className, ...props }: ContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-full max-w-[var(--container-max)] px-5 sm:px-8 lg:px-10", className)}
      {...props}
    />
  );
}
