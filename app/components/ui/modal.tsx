"use client";

import React from "react";
import {
  Root,
  Portal,
  Overlay,
  Content,
  Title,
  Description,
} from "@radix-ui/react-dialog";
import { cn } from "@/app/lib/utils";

export const modalOverlayClassName = cn(
  "fixed inset-0 z-50 bg-black/45",
  "data-[state=open]:animate-in data-[state=closed]:animate-out",
  "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
);

export const modalContentClassName = cn(
  "fixed left-1/2 top-1/2 z-50 w-[90vw] -translate-x-1/2 -translate-y-1/2",
  "bg-bg-primary dark:bg-bg-tertiary rounded-2xl p-6",
  "data-[state=open]:animate-in data-[state=closed]:animate-out",
  "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
  "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
);

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  headerAction,
  children,
}: Props) {
  return (
    <Root open={open} onOpenChange={onOpenChange}>
      <Portal>
        <Overlay className={modalOverlayClassName} />
        <Content
          className={cn(modalContentClassName, "max-w-md")}
          aria-describedby={undefined}
        >
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <Title className="text-lg font-bold text-text-primary">
                {title}
              </Title>
              {description && (
                <Description className="text-sm text-text-muted">
                  {description}
                </Description>
              )}
            </div>
            {headerAction}
          </div>
          {children}
        </Content>
      </Portal>
    </Root>
  );
}
