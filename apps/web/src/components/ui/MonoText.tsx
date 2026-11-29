import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

export type MonoTextProps<T extends ElementType = "span"> = {
  as?: T;
  size?: "xs" | "sm" | "base";
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "size" | "className" | "children">;

const sizeClasses = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
} as const;

export function MonoText<T extends ElementType = "span">({
  as,
  size = "sm",
  className = "",
  children,
  ...props
}: MonoTextProps<T>) {
  const Component = as ?? "span";

  return (
    <Component
      className={`font-mono leading-[1.6] text-neutral-700 ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
