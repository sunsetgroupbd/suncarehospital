"use client";

// components/ui/Button.tsx
import { forwardRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { resolveHref } from "@/lib/navigation";

type Variant = "primary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-green-700 text-white hover:bg-brand-green-800 active:bg-brand-green-900 border border-transparent shadow-subtle",
  outline:
    "border border-brand-green-200 bg-white text-brand-green-800 hover:bg-brand-green-50 hover:border-brand-green-300 active:bg-brand-green-100",
  ghost:
    "text-brand-green-800 hover:bg-brand-green-50 bg-transparent",
  danger:
    "bg-brand-red-600 text-white hover:bg-brand-red-700 active:bg-brand-red-700 border border-transparent shadow-subtle",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3.5 py-2 text-xs font-semibold rounded-md",
  md: "px-5 py-2.5 text-sm font-semibold rounded-lg",
  lg: "px-6 py-3.5 text-sm sm:text-base font-semibold rounded-lg",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      className = "",
      href,
      external,
      children,
      ...props
    },
    ref
  ) => {
    const pathname = usePathname();

    const classes = [
      "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-150 cursor-pointer select-none",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green-600 focus-visible:ring-offset-2",
      variantClasses[variant],
      sizeClasses[size],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    if (href) {
      const resolvedHref = resolveHref(href, pathname);
      const isInternal = resolvedHref.startsWith("/") || resolvedHref.startsWith("#");

      if (isInternal && !external) {
        return (
          <Link
            href={resolvedHref}
            className={classes}
            onClick={props.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
          >
            {children}
          </Link>
        );
      }

      return (
        <a
          href={resolvedHref}
          className={classes}
          onClick={props.onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
