import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonBaseProps {
  readonly children: ReactNode;
  readonly variant?: ButtonVariant;
  readonly className?: string;
}

type ButtonElementProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps | "href"> & {
    readonly href?: never;
  };

type ButtonAnchorProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps | "href"> & {
    readonly href: string;
  };

export type ButtonProps = ButtonElementProps | ButtonAnchorProps;

export function Button(props: ButtonProps) {
  if ("href" in props && props.href) {
    const { children, className, variant = "primary", href, ...anchorProps } =
      props as ButtonAnchorProps;

    return (
      <a
        {...anchorProps}
        href={href}
        className={cn("button", `button--${variant}`, className)}
      >
        {children}
      </a>
    );
  }

  const { children, className, variant = "primary", ...buttonProps } =
    props as ButtonElementProps;

  return (
    <button
      {...buttonProps}
      className={cn("button", `button--${variant}`, className)}
    >
      {children}
    </button>
  );
}
