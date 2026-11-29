import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

export type ButtonVariant = "primary" | "dark" | "ghost";
export type ButtonSize = "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonLinkProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    href: string;
  };

type ButtonActionProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

export type ButtonProps = ButtonLinkProps | ButtonActionProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-google-red text-white hover:bg-[#d93025]",
  dark: "bg-ink text-white hover:bg-neutral-800",
  ghost: "bg-transparent text-ink hover:bg-black/5",
};

const baseClasses =
  "inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue";

const sizeClasses: Record<ButtonSize, string> = {
  md: "",
  lg: "h-[66px] min-h-0 min-w-[338px] px-10 py-0 text-[18px] font-normal max-[639px]:h-14 max-[639px]:min-w-0 max-[639px]:w-full",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ("href" in props && typeof props.href === "string") {
    const { href, ...linkProps } = props;

    return (
      <a className={classes} href={href} {...linkProps}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={props.type ?? "button"} {...props}>
      {children}
    </button>
  );
}
