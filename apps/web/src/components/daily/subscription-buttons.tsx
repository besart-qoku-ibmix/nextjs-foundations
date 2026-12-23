"use client";

import { Button } from "@repo/ui/components/button";
import type { ComponentProps, ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { subscribe, unsubscribe } from "@/app/actions/subscription";

type ButtonVariant = ComponentProps<typeof Button>["variant"];
type ButtonSize = ComponentProps<typeof Button>["size"];

type FormButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const PendingButton = ({
  children,
  variant,
  size,
  className,
}: FormButtonProps) => {
  const { pending } = useFormStatus();
  return (
    <Button
      aria-disabled={pending}
      className={className}
      disabled={pending}
      size={size}
      type="submit"
      variant={variant}
    >
      {children}
    </Button>
  );
};

export const SubscribeButton = (props: FormButtonProps) => (
  <form action={subscribe}>
    <PendingButton {...props} />
  </form>
);

export const UnsubscribeButton = (props: FormButtonProps) => (
  <form action={unsubscribe}>
    <PendingButton {...props} />
  </form>
);
