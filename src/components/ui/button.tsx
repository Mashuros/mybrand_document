import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet";
};

const variantStyles = {
  primary: "bg-accent text-on-accent hover:brightness-95",
  secondary: "border border-border bg-surface text-foreground hover:bg-accent-soft",
  quiet: "text-foreground hover:bg-accent-soft",
};

export function Button({
  className = "",
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 ${variantStyles[variant]} ${className}`}
      type={type}
      {...props}
    />
  );
}
